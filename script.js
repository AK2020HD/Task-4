document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const formMsg = document.getElementById('form-msg');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (name && email && message) {
            formMsg.textContent = "Thank you! Your message has been sent.";
            formMsg.style.color = "green";
            form.reset();
        } else {
            formMsg.textContent = "Please fill in all fields.";
            formMsg.style.color = "red";
        }
    });
});
