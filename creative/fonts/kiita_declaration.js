window.addEventListener("DOMContentLoaded", () => {
    const main = document.getElementsByTagName("main")[0];
    document.getElementById("font-selector").addEventListener("change", (event) => {
        main.className = event.target.value;
    });
});