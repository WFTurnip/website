document.addEventListener("DOMContentLoaded", () => {
    const mainTitle = document.querySelector("main h1");
    if (!mainTitle) {
        return;
    }
    const headingNodes = Array.from(document.querySelectorAll("main h2, main h3")).filter(navigationElement => !navigationElement.closest("nav"));
    if (headingNodes.length === 0) {
        return;
    }
    const tableOfContentsNavigation = document.createElement("nav");
    tableOfContentsNavigation.id = "table-of-contents-navigation";
    const sectionTitle = document.createElement("h2");
    sectionTitle.textContent = "\u{76EE}\u{6B21}";
    sectionTitle.id = "table-of-contents";
    tableOfContentsNavigation.appendChild(sectionTitle);
    const baseLevel = Math.min(...headingNodes.map(heading => parseInt(heading.tagName[1])));
    const headings = new Map();
    headingNodes.forEach((headingElements, indexNumber) => {
        if (!headingElements.id) {
            headingElements.id = "heading-" + indexNumber;
        }
        headings.set(headingElements, {
            id: headingElements.id,
            text: headingElements.textContent.trim(),
            level: parseInt(headingElements.tagName[1]) - baseLevel + 1
        });
    });
    const rootOrderedList = document.createElement("ol");
    tableOfContentsNavigation.appendChild(rootOrderedList);
    let depth = [{depthLevel: 0, orderedList: rootOrderedList}];
    headings.forEach(heading => {
        while (heading.level > depth[depth.length - 1].depthLevel + 1) {
            const parentOrderedList = depth[depth.length - 1].orderedList;
            let lastListItem = parentOrderedList.lastElementChild;
            if (!lastListItem) {
                lastListItem = document.createElement("li");
                parentOrderedList.appendChild(lastListItem);
            }
            const childOrderedList = document.createElement("ol");
            lastListItem.appendChild(childOrderedList);
            depth.push({
                depthLevel: depth[depth.length - 1].depthLevel + 1,
                orderedList: childOrderedList
            });
        }
        while (heading.level <= depth[depth.length - 1].depthLevel && depth.length > 1) {
            depth.pop();
        }
        const listItem = document.createElement("li");
        const anchorLink = document.createElement("a");
        anchorLink.href = "#" + heading.id;
        anchorLink.textContent = heading.text;
        listItem.appendChild(anchorLink);
        depth[depth.length - 1].orderedList.appendChild(listItem);
    });
    const beforeHorizontalRule = document.createElement("hr");
    const afterHorizontalRule = document.createElement("hr");
    mainTitle.parentNode.insertBefore(beforeHorizontalRule, mainTitle.nextSibling);
    mainTitle.parentNode.insertBefore(tableOfContentsNavigation, beforeHorizontalRule.nextSibling);
    mainTitle.parentNode.insertBefore(afterHorizontalRule, tableOfContentsNavigation.nextSibling);
});