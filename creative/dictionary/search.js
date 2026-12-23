document.addEventListener("DOMContentLoaded", async () => {
    const parameters = new URLSearchParams(window.location.search);
    const searchWord = parameters.get("searchInput") || "";
    const searchWordLower = searchWord.toLowerCase();
    const consonants = parameters.get("consonants") === "true";
    const roots = parameters.get("roots") === "true";
    const words = parameters.get("words") === "true";
    document.getElementById("searchInput").value = searchWord;
    document.getElementById("consonants").checked = consonants;
    document.getElementById("roots").checked = roots;
    document.getElementById("words").checked = words;
    const titleContainer = document.querySelector("h1");
    const searchOptionContainer = document.getElementById("option");
    const searchResultContainer = document.getElementById("search-result");
    titleContainer.innerHTML = "";
    searchOptionContainer.innerHTML = "";
    searchResultContainer.innerHTML = "";
    if (!searchWord) {
        document.title = "検索結果";
        titleContainer.textContent = "検索結果";
        const searchResultMessage = document.createElement("p");
        searchResultMessage.textContent = "検索語が入力されていないので，検索を行いません．";
        searchResultMessage.classList.add("warning");
        searchResultContainer.appendChild(searchResultMessage);
        console.warn("検索語が入力されていないので，検索を行いません．");
        return;
    } else {
        document.title = searchWord.toUpperCase() + "の検索結果";
        const titleContainerSpan = document.createElement("span");
        titleContainerSpan.textContent = searchWord;
        titleContainerSpan.classList.add("xesada");
        titleContainerSpan.setAttribute("translate", "no");
        titleContainer.appendChild(titleContainerSpan);
        titleContainer.append("の検索結果");
        const resultList = document.querySelectorAll("ol li:nth-child(2)");
        resultList.forEach((list) => {
            const resultListSpan = document.createElement("span");
            resultListSpan.textContent = searchWord;
            resultListSpan.classList.add("xesada");
            resultListSpan.setAttribute("translate", "no");
            list.replaceChildren(resultListSpan);
            list.append("の検索結果");
        });
    }
    if (!consonants && !roots && !words) {
        const searchOptionMessage = document.createElement("p");
        searchOptionMessage.textContent = "絞込設定が選択されていないので，絞り込み検索を行いません．";
        searchOptionMessage.classList.add("warning");
        searchOptionContainer.appendChild(searchOptionMessage);
        console.warn("絞込設定が選択されていないので，絞り込み検索を行いません．");
    } else {
        const menu = document.createElement("menu");
        menu.classList.add("options");
        /**
         * 絞込設定の表示要素を作成する関数
         * @param {String} label ラベル
         * @param {Boolean} isTrue `true`かどうか
         * @returns {HTMLElement} 作成された表示要素
         */
        const createOptionList = (label, isTrue) => {
            const listItem = document.createElement("li");
            listItem.textContent = label;
            const strong = document.createElement("strong");
            strong.textContent = isTrue ? "真" : "偽";
            strong.classList.add(isTrue ? "true" : "false");
            listItem.appendChild(strong);
            return listItem;
        }
        menu.appendChild(createOptionList("子音検索：", consonants));
        menu.appendChild(createOptionList("語根検索：", roots));
        menu.appendChild(createOptionList("単語検索：", words));
        searchOptionContainer.appendChild(menu);
    }
    const anyOptionTrue = consonants || roots || words;
    searchResultContainer.appendChild(await consonantsSearch(searchWordLower, consonants, anyOptionTrue));
    searchResultContainer.appendChild(await rootsSearch(searchWordLower, roots, anyOptionTrue));
    searchResultContainer.appendChild(await wordsSearch(searchWordLower, words, anyOptionTrue));
});
/**
 * 子音検索を行う関数
 * @param {String} searchWordLower 検索語の小文字表記
 * @param {Boolean} isTrue 子音絞込設定が`true`かどうか
 * @param {Boolean} anyOptionTrue いずれかの絞込設定が`true`かどうか
 * @returns 子音検索の結果を含む`details`要素
 * @throws 子音の取得に失敗した場合のエラー
 */
async function consonantsSearch(searchWordLower, isTrue, anyOptionTrue) {
    const details = document.createElement("details");
    details.open = isTrue || !anyOptionTrue;
    const summary = document.createElement("summary");
    summary.textContent = "子音検索";
    details.appendChild(summary);
    try {
        let filename = "index";
        const data = await fetchFileForSearch(filename);
        const filtered = filterData(data, searchWordLower, "consonants");
        filtered.forEach(item => {
            const consonantDescriptionList = document.createElement("dl");
            const consonantIndex = document.createElement("dt");
            const consonant = document.createElement("b");
            consonant.textContent = searchWordLower.charAt(0);
            consonant.classList.add("xesada");
            consonant.setAttribute("translate", "no");
            consonantIndex.append(consonant);
            const consonantConcept = document.createElement("span");
            consonantConcept.textContent = item.consonantConcept;
            consonantIndex.append(consonantConcept);
            consonantDescriptionList.appendChild(consonantIndex);
            details.appendChild(consonantDescriptionList);
            const consonantHref = document.createElement("dd");
            const anchor = document.createElement("a");
            const span = document.createElement("b");
            span.classList.add("xesada");
            span.setAttribute("translate", "no");
            span.textContent = item.consonant;
            anchor.href = "html_index" + "/" + item.consonantHtmlHref;
            anchor.append(span, "を頭字とする語根の一覧");
            consonantHref.appendChild(anchor);
            consonantDescriptionList.appendChild(consonantHref);
            details.appendChild(consonantDescriptionList);
            console.log("子音情報を取得しました：", item.consonant);
        });
    } catch (error) {
        console.error(error);
        const message = document.createElement("p");
        message.textContent = "子音情報の取得に失敗しました．";
        message.classList.add("warning");
        details.appendChild(message);
    }
    return details;
}
/**
 * 語根検索を行う関数
 * @param {String} searchWordLower 検索語の小文字表記
 * @param {Boolean} isTrue 語根絞込設定が`true`かどうか
 * @param {Boolean} anyOptionTrue いずれかの絞込設定が`true`かどうか
 * @returns 語根検索の結果を含む`details`要素
 * @throws 語根の取得に失敗した場合のエラー
 */
async function rootsSearch(searchWordLower, isTrue, anyOptionTrue) {
    const details = document.createElement("details");
    details.open = isTrue || !anyOptionTrue;
    const summary = document.createElement("summary");
    summary.textContent = "語根検索";
    details.appendChild(summary);
    let filename = searchWordLower.charAt(0);
    try {
        const data = await fetchFileForSearch(filename);
        const filtered = filterData(data, searchWordLower, "roots");
        filtered.forEach(item => {
            const rootDescriptionList = document.createElement("dl");
            const rootIndex = document.createElement("dt");
            const root = document.createElement("b");
            root.textContent = item.root;
            root.classList.add("xesada");
            root.setAttribute("translate", "no");
            rootIndex.append(root);
            const rootConcept = document.createElement("span");
            rootConcept.textContent = item.rootConcept;
            rootIndex.appendChild(rootConcept);
            rootDescriptionList.appendChild(rootIndex);
            details.appendChild(rootDescriptionList);
            const rootHref = document.createElement("dd");
            const anchor = document.createElement("a");
            const span = document.createElement("b");
            span.classList.add("xesada");
            span.setAttribute("translate", "no");
            span.textContent = item.root;
            anchor.href = "html_index" + "/" + item.rootHtmlHref;
            anchor.append(span, "を語根とする語の一覧");
            rootHref.appendChild(anchor);
            rootDescriptionList.appendChild(rootHref);
            console.log("語根情報を取得しました：", item.root);
        });
    } catch (error) {
        console.error(error);
        const message = document.createElement("p");
        message.textContent = "語根情報の取得に失敗しました．";
        message.classList.add("warning");
        details.appendChild(message);
    }
    return details;
}
/**
 * 単語検索を行う関数
 * @param {String} searchWordLower 検索語の小文字表記
 * @param {Boolean} isTrue 単語絞込設定が`true`かどうか
 * @param {Boolean} anyOptionTrue いずれかの絞込設定が`true`かどうか
 * @returns 単語検索の結果を含む`details`要素
 * @throws 単語の取得に失敗した場合のエラー
 */
async function wordsSearch(searchWordLower, isTrue, anyOptionTrue) {
    const details = document.createElement("details");
    details.open = isTrue || !anyOptionTrue;
    const summary = document.createElement("summary");
    summary.textContent = "単語検索";
    details.appendChild(summary);
    let searchChars = document.createElement("span");
    searchChars.classList.add("xesada");
    searchChars.textContent = [0, 2, 4].map(i => searchWordLower.charAt(i)).join("");
    let filename = searchWordLower.charAt(0) + "/" + [0, 2, 4].map(i => searchWordLower.charAt(i) || "").join("");
    try {
        const data = await fetchFileForSearch(filename);
        const filtered = filterData(data, searchWordLower, "words");
        filtered.forEach(item => {
            const wordDescriptionList = document.createElement("dl");
            const wordIndex = document.createElement("dt");
            const index = document.createElement("strong");
            index.textContent = item.word;
            index.classList.add("index", "xesada");
            index.setAttribute("translate", "no");
            wordIndex.append(index);
            const pronunciation = document.createElement("span");
            pronunciation.textContent = "/" + item.wordPronunciation + "/";
            pronunciation.classList.add("pronunciation");
            pronunciation.setAttribute("translate", "no");
            wordIndex.append(pronunciation);
            const wordCases = document.createElement("span");
            wordCases.textContent = item.wordCases;
            wordCases.classList.add("cases");
            wordIndex.append(wordCases);
            const wordPartOfSpeech = document.createElement("span");
            wordPartOfSpeech.textContent = item.wordPartOfSpeech;
            wordPartOfSpeech.classList.add("part-of-speech");
            wordIndex.append(wordPartOfSpeech);
            wordDescriptionList.appendChild(wordIndex);
            details.appendChild(wordDescriptionList);
            const wordMeaning = document.createElement("dd");
            wordMeaning.textContent = item.wordMeaning;
            wordDescriptionList.appendChild(wordMeaning);
            const wordLink = document.createElement("dd");
            const anchor = document.createElement("a");
            const word = document.createElement("span");
            word.classList.add("xesada");
            word.textContent = item.word;
            anchor.href = "html_index" + "/" + item.wordHtmlHref + ":~:text=" + encodeURIComponent(item.word) + encodeURIComponent("/" + item.wordPronunciation + "/") + encodeURIComponent(item.wordCases) + encodeURIComponent(item.wordPartOfSpeech);
            anchor.append(searchChars, "を語根とする語の一覧#", word);
            wordLink.appendChild(anchor);
            wordDescriptionList.appendChild(wordLink);
            details.appendChild(wordDescriptionList);
            console.log("単語情報を取得しました：", item.word);
        });
    } catch (error) {
        console.error(error);
        const message = document.createElement("p");
        message.textContent = "単語情報の取得に失敗しました．";
        message.classList.add("warning");
        details.appendChild(message);
    }
    return details;
}
/**
 * 検索語に応じて`JSON`ファイルをフェッチする関数
 * @param {String} searchWord 検索語
 * @returns フェッチしたデータの`JSON`オブジェクト
 * @throws ファイルが見つからない場合のエラー
 */
async function fetchFileForSearch(searchWord) {
    const filename = "json_index" + "/" + encodeURIComponent(searchWord) + ".json";
    const response = await fetch(filename);
    if (!response.ok) {
        throw new Error("ファイルが見つかりませんでした．");
    }
    return await response.json();
}
/**
 * 検索語句をフィルタリングする関数
 * @param {Object} data 検索対象のデータ
 * @param {String} searchWord 検索語
 * @param {String} type 検索タイプ
 * @returns フィルタリングされたデータの配列
 * @throws 不正な検索タイプの場合のエラー
 */
function filterData(data, searchWord, type) {
    const wordLower = searchWord.toLowerCase();
    switch (type) {
        case "consonants":
            return data.consonants.filter(item => item.consonant.toLowerCase() === wordLower.charAt(0));
        case "roots":
            return data.roots.filter(item => item.root.toLowerCase() === [0, 2, 4].map(i => wordLower.charAt(i) || "").join(""));
        case "words":
            return data.words.filter(item => item.word.toLowerCase() === wordLower);
        default:
            return [];
    }
}
