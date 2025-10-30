import React from 'react';

// const faqData = [
//   { question: 'How do I start the 30 Days 30 Books Challenge?', answer: 'Begin with a 1-month plan; track progress on your dashboard.' },
//   { question: 'What if I can’t finish the challenge?', answer: 'Switch to a 6-month or 1-year plan, or continue monthly without rewards.' },
//   { question: 'How do I get the 20% referral discount?', answer: 'Use a friend’s promo code at checkout.' },
//   { question: 'What happens if I complete the challenge?', answer: 'Admin is notified for 11-month free extension.' },
//   { question: 'How do I earn referral commissions?', answer: 'Earn 20% per new buyer, paid monthly.' },
//   { question: 'Does the challenge apply to 6-month or 1-year plans?', answer: 'No, 1-month only.' },
//   { question: 'What if I cancel my subscription?', answer: 'Future commissions stop; new buyers still get the discount.' },
//   { question: 'Can I use my account on multiple devices?', answer: 'No, one device at a time.' },
//   { question: 'What happens to my promo code if I cancel?', answer: 'It’s lost; a new subscription gets a new code.' },
//   { question: 'How are commissions verified and paid?', answer: 'Linked to active subscription, paid monthly (method TBD).' },
//   { question: 'What if I fail a test?', answer: 'Book marked "Completed" (no *), try another book (one attempt only).' },
//   { question: 'Can I track challenge progress on 6-month or 1-year plans?', answer: 'No.' },
//   { question: 'Can I switch plans?', answer: 'Yes, to larger plans only (orange active, green upgradeable).' },
//   { question: 'Is there a refund policy?', answer: 'No, due to referral commissions.' },
//   { question: 'Are these prices fixed?', answer: 'No, promotional; prices may increase with adjusted commissions.' },
//   { question: 'What if I haven’t listened to the entire book?', answer: 'Test button inactive; warning displayed.' },
//   { question: 'Can I retake a test if I fail?', answer: 'No, one attempt per book.' },
//   { question: 'Will I receive updates on my challenge progress?', answer: 'Yes, daily emails with progress and motivation.' },
//   { question: 'Can I complete all 30 books in one day?', answer: 'No, must span 10 distinct days, 10 tests/day limit.' }
// ];


const faqData = [
  { question: 'How do I start the Challenge?', answer: 'Purchase the 1-month plan and begin tracking on your dashboard.' },
  { question: 'What if I don’t finish in 30 days?', answer: 'Your plan auto-renews for another month until you cancel.' },
  { question: 'How do I get the 20% discount?', answer: 'Use a friend’s promo code at checkout.' },
  { question: 'Do I keep the discount after renewal?', answer: 'Yes — it applies to every renewal.' },
  { question: 'What if I complete the Challenge?', answer: 'You receive 11 months free automatically; no charges until it ends.' },
  { question: 'Can I earn commission while on the free period?', answer: 'No; commissions resume after paid billing restarts.' },
  { question: 'When are commissions paid?', answer: 'Monthly, after invoice verification (method TBD).' },
  { question: 'What happens if I cancel?', answer: 'Your promo code and commissions stop immediately.' },
  { question: 'Does my buyer still get a discount if I cancel?', answer: 'Yes, but you won’t earn from it.' },
  { question: 'Is the Challenge available on 6- or 12-month plans?', answer: 'No, 1-month only.' },
  { question: 'Can I take tests without listening to 100%?', answer: 'No, a warning appears and test stays locked.' },
  { question: 'Can I retake tests?', answer: 'No, each book has one attempt.' },
  { question: 'Is there a daily limit?', answer: 'Yes, 10 tests per day.' },
  { question: 'Will I get daily progress emails?', answer: 'Yes, with motivation and stats.' },
  { question: 'Can I finish all books in one day?', answer: 'No, needs ≥10 distinct days.' },
  { question: 'Is there a refund policy?', answer: 'No, due to commissions.' },
  { question: 'Can I switch plans?', answer: 'Yes, to larger plans only.' },
  { question: 'Are prices fixed?', answer: 'No, they may rise with adjusted commissions.' },
  { question: 'How is abuse prevented?', answer: 'Anti-fraud detection and manual review systems.' },
  { question: 'When does auto-renew stop?', answer: 'Only when user cancels manually.' }
];


const Faqs = () => {
  return (
    <div className="faq-smartlife-section py-5 container rounded-5">
      <div className="container">
        <div className="w-lg-75 mx-auto text-center mb-5">
          <h6 className="faq-smartlife-subtitle">FAQ | Frequently Asked Questions</h6>
          <h2 className="faq-smartlife-title">Have a Question?</h2>
        </div>

        <div className="accordion accordion-flush" id="faqAccordion">
          {faqData.map((item, index) => {
            const faqId = `faq${index}`;
            const headingId = `heading${index}`;
            return (
              <div className="accordion-item" key={index}>
                <h2 className="accordion-header" id={headingId}>
                  <button
                    className={`accordion-button ${index !== 0 ? 'collapsed' : ''}`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#${faqId}`}
                    aria-expanded={index === 0 ? 'true' : 'false'}
                    aria-controls={faqId}
                  >
                    {item.question}
                  </button>
                </h2>
                <div
                  id={faqId}
                  className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`}
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Faqs;
