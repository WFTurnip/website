window.addEventListener("DOMContentLoaded", () => {
    const firstName = "tomohiro";
    const lastName = "kabura";
    const user = firstName + "." + lastName;
    const domain = "icloud.com";
    const email = user + "@" + domain;
    const link = document.getElementById("emailLink");
    link.href = "mailto:" + email;
});