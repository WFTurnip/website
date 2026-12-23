document.addEventListener("DOMContentLoaded", () => {
    const allDetails = document.querySelectorAll("details");
    allDetails.forEach(details => {
        const summary = details.querySelector("summary");
        const updateText = () => {
            if (details.open) {
                summary.textContent = "\u{9589}";
            } else {
                summary.textContent = "\u{958B}";
            }
        };
        details.addEventListener("toggle", updateText);
    });
});