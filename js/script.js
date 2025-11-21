document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('[data-contact-form]');
    const formMessage = document.querySelector('[data-form-message]');

    if (contactForm && formMessage) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const name = contactForm.querySelector('input[name="name"]').value.trim();
            const email = contactForm.querySelector('input[name="email"]').value.trim();
            const message = contactForm.querySelector('textarea[name="message"]').value.trim();

            if (!name || !email.includes('@') || message.length < 10) {
                formMessage.textContent = 'Please share your name, a valid email, and a short message (10+ characters).';
                formMessage.style.color = '#c0392b';
                return;
            }

            formMessage.textContent = `Thank you, ${name}! I will write back soon.`;
            formMessage.style.color = '#1d7d4f';
            contactForm.reset();
        });
    }
});
