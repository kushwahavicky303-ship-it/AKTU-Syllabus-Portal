const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const submitButton = document.getElementById("submitBtn");

const isLocalDevelopment = ["localhost", "127.0.0.1"].includes(window.location.hostname);
const configuredApiBase = window.AKTU_API_BASE_URL || (isLocalDevelopment ? "http://localhost:8080" : "");
const apiBaseUrl = configuredApiBase.replace(/\/+$/, "");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name.length < 2 || !email || subject.length < 3 || message.length < 10) {
        showMessage("Please check your details. Name, email, subject and a message of at least 10 characters are required.", "red");
        return;
    }

    if (!apiBaseUrl) {
        showMessage("Contact submissions are not connected on this deployment yet. Please try again later.", "red");
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";

    try {
        const response = await fetch(`${apiBaseUrl}/api/contact`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                fullName: name,
                email: email,
                subject: subject,
                message: message
            })
        });

        const responseData = await response.json().catch(() => ({}));

        if (!response.ok) {
            const fieldErrors = responseData.errors && typeof responseData.errors === "object"
                ? Object.values(responseData.errors).join(" ")
                : "";
            throw new Error(
                responseData.detail ||
                responseData.message ||
                fieldErrors ||
                "Your message could not be submitted. Please check the details and try again."
            );
        }

        showMessage("Your message has been submitted successfully!", "green");
        contactForm.reset();

    } catch (error) {
        const messageText = error instanceof TypeError
            ? "Unable to reach the contact service. Please check that the backend is running and try again."
            : error.message || "Unable to submit your message. Please try again.";
        showMessage(messageText, "red");
        console.error("Contact form submission failed:", error);

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
    }
});

function showMessage(message, color) {
    formMessage.textContent = message;
    formMessage.style.color = color;
}

contactForm.addEventListener("input", function () {
    formMessage.textContent = "";
});
