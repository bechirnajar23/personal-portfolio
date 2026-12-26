
const contactForm = document.getElementById("contact-form");
const contactMessage = document.getElementById("contact-message");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const lang = localStorage.getItem("selectedLanguage") || "fr";

    const name = document.getElementById("user_name").value.trim();
    const email = document.getElementById("user_email").value.trim();
    const subject = document.getElementById("user_subject").value.trim();
    const message = document.getElementById("user_message").value.trim();

    if (!name || !email || !subject || !message) {
        contactMessage.textContent = lang === "fr"
            ? "Veuillez remplir tous les champs."
            : "Please fill in all fields.";
        return;
    }

    const recipient = "TON_EMAIL@example.com";

    const body =
        `Nom : ${name}\nEmail : ${email}\n\n${message}`;

    const mailto =
        `mailto:${recipient}?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

    contactMessage.textContent = lang === "fr"
        ? "Votre application e-mail va s'ouvrir pour confirmer l'envoi."
        : "Your email application will open so you can confirm sending.";

    window.location.href = mailto;
});
