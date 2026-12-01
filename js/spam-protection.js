/*--------------------- Contact form ---------------------*/

const contactFormElement = document.getElementById("contact-form");
const formStatusElement = document.getElementById("form-status");
const directContactLink = document.getElementById("contact-fallback");
const contactSubmitButtonElement =
    contactFormElement?.querySelector(".contact-button");

const submitCooldownMs = 30_000;
const formResetDelayMs = 3_000;

let lastSubmit = 0;
let currentFormStatusKey = "contact.awaiting";
let currentSubmitButtonKey = "contact.submit";


/*--------------------- Status Message ---------------------*/

function setFormStatus(messageKey) {
    currentFormStatusKey = messageKey;

    if (!formStatusElement) {
        return;
    }

    formStatusElement.textContent = translate(messageKey);
}

function setSubmitButtonText(messageKey) {
    currentSubmitButtonKey = messageKey;

    if (contactSubmitButtonElement) {
        contactSubmitButtonElement.textContent = translate(messageKey);
    }
}


/*--------------------- Contact Form ---------------------*/

if (contactFormElement && contactSubmitButtonElement && formStatusElement && directContactLink &&
    /^https:\/\/formspree\.io\/f\/[a-z0-9]+$/.test(contactFormElement.action)) {
    contactFormElement.addEventListener("submit", async function (event) {
        event.preventDefault();

        const honeypot = document.getElementById("website");
        const submitButton = contactSubmitButtonElement;
        if (submitButton.disabled) {
            return;
        }

        /*--------------------- Honeypot Check ---------------------*/

        if (honeypot && honeypot.value.trim() !== "") {
            alert(translate("contact.unauthorized"));
            return;
        }

        /*--------------------- Offline Check ---------------------*/

        if (!navigator.onLine) {
            setFormStatus("contact.offline");
            setSubmitButtonText("contact.retry");
            return;
        }

        /*--------------------- Cooldown Check ---------------------*/

        const now = Date.now();

        if (now - lastSubmit < submitCooldownMs) {
            alert(translate("contact.cooldown"));

            return;
        }

        /*--------------------- Transmission Start ---------------------*/

        submitButton.disabled = true;
        setSubmitButtonText("contact.transmitting");
        setFormStatus("contact.sending");

        try {
            const response = await fetch(contactFormElement.action, {
                method: "POST",
                body: new FormData(contactFormElement),
                headers: { Accept: "application/json" },
                redirect: "error",
                signal: AbortSignal.timeout(15000)
            });
            if (response.status === 429) {
                setFormStatus("contact.rateLimited");
                submitButton.disabled = false;
                setSubmitButtonText("contact.retry");
                directContactLink.hidden = false;
                return;
            }
            if (!response.ok) {
                throw new Error("Formspree did not accept the submission");
            }
            directContactLink.hidden = true;

            lastSubmit = Date.now();

            setFormStatus("contact.success");
            setSubmitButtonText("contact.complete");

            contactFormElement.reset();

            setTimeout(() => {
                submitButton.disabled = false;
                setSubmitButtonText("contact.submit");
                setFormStatus("contact.awaiting");
            }, formResetDelayMs);

        } catch {

            const errorMessageKey = navigator.onLine
                ? "contact.failed"
                : "contact.connectionLost";

            setFormStatus(errorMessageKey);
            directContactLink.hidden = false;

            submitButton.disabled = false;
            setSubmitButtonText("contact.retry");
        }
    });

    contactFormElement.hidden = false;
    formStatusElement.hidden = false;

    directContactLink.hidden = true;
}


/*--------------------- Network Status ---------------------*/

window.addEventListener("offline", () => {
    setFormStatus("contact.offlineStatus");
});

window.addEventListener("online", () => {
    setFormStatus("contact.restored");
});

document.addEventListener("languagechange", () => {
    setFormStatus(currentFormStatusKey);
    setSubmitButtonText(currentSubmitButtonKey);
});
