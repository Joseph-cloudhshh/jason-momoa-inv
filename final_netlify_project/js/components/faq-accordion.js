export const initFaqAccordion = (containerId) => {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`FAQ accordion container with ID '${containerId}' not found.`);
        return;
    }

    const faqData = [
        {
            question: "What is Momoa Investments?",
            answer: "Momoa Investments is a pioneering platform dedicated to impact investing, allowing individuals to co-invest in sustainable ventures, conservation efforts, and purpose-driven creative projects championed by Jason Momoa. We focus on opportunities that deliver both financial returns and measurable positive environmental and social impact."
        },
        {
            question: "How can I invest?",
            answer: "Begin by creating your secure account and linking a verified payment method. You can then explore our carefully curated portfolio of impact-driven companies and purchase shares directly through your personalized dashboard."
        },
        {
            question: "Are these real investments?",
            answer: "Absolutely. Momoa Investments partners with legitimate, audited companies that are actively making a difference in sustainability, conservation, and authentic craftsmanship. Your investments contribute directly to their growth and impact."
        },
        {
            question: "How does the \"Donate\" button work?",
            answer: "The 'Donate & Support' button allows you to directly contribute to Jason Momoa's ongoing philanthropic and advocacy initiatives, including ocean conservation and community empowerment, by tipping credits securely through the platform."
        },
        {
            question: "How can I contact support?",
            answer: "For personalized assistance, please connect with our dedicated support team via the contact form on your dashboard or email us at JasonMomoa-Investment@usa.com."
        }
    ];

    container.innerHTML = faqData.map(faq => `
        <div class="faq-item">
            <h3>${faq.question}</h3>
            <div class="faq-answer-content">
                <p>${faq.answer}</p>
                <div class="faq-feedback">
                    <p>Was this helpful?</p>
                    <button class="feedback-btn yes-btn">Yes</button>
                    <button class="feedback-btn no-btn">No</button>
                    <span class="feedback-message"></span>
                </div>
            </div>
        </div>
    `).join('');

    container.querySelectorAll('.faq-item').forEach(faqItem => {
        const faqQuestion = faqItem.querySelector('h3');
        const yesBtn = faqItem.querySelector('.yes-btn');
        const noBtn = faqItem.querySelector('.no-btn');
        const messageSpan = faqItem.querySelector('.feedback-message');

        faqQuestion.addEventListener('click', () => {
            faqItem.classList.toggle('active');
        });

        const handleFeedback = (isHelpful) => {
            yesBtn.disabled = true;
            noBtn.disabled = true;
            yesBtn.style.opacity = '0.5';
            noBtn.style.opacity = '0.5';
            
            messageSpan.textContent = isHelpful ? 'Thank you!' : 'We appreciate your feedback.';
            messageSpan.style.opacity = '1';
            
            setTimeout(() => {
                messageSpan.style.opacity = '0'; // Fade out the message
                messageSpan.textContent = ''; // Clear content
            }, 2000); // Message visible for 2 seconds

            console.log(`FAQ feedback: ${isHelpful ? 'Helpful' : 'Not Helpful'}`);
        };

        if (yesBtn) {
            yesBtn.addEventListener('click', () => handleFeedback(true));
        }
        if (noBtn) {
            noBtn.addEventListener('click', () => handleFeedback(false));
        }
    });
};