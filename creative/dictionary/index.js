document.addEventListener("DOMContentLoaded", () => {
    const lastSection = document.querySelector("main section:last-of-type");
    if (!lastSection) {
        return;
    }
    const indexNodes = Array.from(document.querySelectorAll("main dfn")).filter(navigationElement => !navigationElement.closest("nav"));
    if (indexNodes.length === 0) {
        return;
    }
    const indexNavigation = document.createElement("nav");
    indexNavigation.id = "index-navigation";
    const sectionTitle = document.createElement("h2");
    sectionTitle.textContent = "\u{7D22}\u{5F15}";
    sectionTitle.id = "index";
    indexNavigation.appendChild(sectionTitle);
    const descriptionList = document.createElement("dl");
    indexNavigation.appendChild(descriptionList);
    const indexes = new Map();
    indexNodes.forEach((defineElements, indexNumber) => {
        const appearanceNumber = indexNumber + 1;
        if (!defineElements.id) {
            defineElements.id = "index-" + appearanceNumber;
        }
        const descriptionTermText = defineElements.textContent.trim();
        if (!indexes.has(descriptionTermText)) {
            const descriptionTermId = "description-" + appearanceNumber;
            const descriptionTerm = document.createElement("dt");
            descriptionTerm.textContent = descriptionTermText;
            descriptionTerm.id = descriptionTermId;
            descriptionList.appendChild(descriptionTerm);
            const descriptionDetails = document.createElement("dd");
            descriptionList.appendChild(descriptionDetails);
            indexes.set(descriptionTermText, {
                id: descriptionTermId,
                details: descriptionDetails
            });
        }
        const indexEntry = indexes.get(descriptionTermText);
        const indexMarker = document.createElement("sup");
        const indexAnchorLink = document.createElement("a");
        indexAnchorLink.href = "#" + indexEntry.id;
        indexAnchorLink.textContent = "[" + appearanceNumber + "]";
        indexAnchorLink.className = "index-reference";
        indexMarker.appendChild(indexAnchorLink);
        defineElements.after(indexMarker);
        const anchorText = indexEntry.details;
        if (anchorText.childNodes.length > 0) {
            anchorText.appendChild(document.createTextNode(", "));
        }
        const anchor = document.createElement("a");
        anchor.href = "#" + defineElements.id;
        anchor.textContent = appearanceNumber;
        anchorText.appendChild(anchor);
    });
    const beforeHorizontalRule = document.createElement("hr");
    const afterHorizontalRule = document.createElement("hr");
    lastSection.parentNode.insertBefore(beforeHorizontalRule, lastSection.nextSibling);
    lastSection.parentNode.insertBefore(indexNavigation, beforeHorizontalRule.nextSibling);
    lastSection.parentNode.insertBefore(afterHorizontalRule, indexNavigation.nextSibling);
});