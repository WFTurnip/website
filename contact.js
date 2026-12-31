window.addEventListener("DOMContentLoaded", () => {
    const firstName = "tomohiro";
    const lastName = "kabura";
    const user = firstName + "." + lastName;
    const domain = "icloud.com";
    const eMail = user + "@" + domain;
    const link = document.getElementById("e-mail-link");
    link.href = "mailto:" + eMail;
});