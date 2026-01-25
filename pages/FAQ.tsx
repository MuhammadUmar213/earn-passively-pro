import React, { useState } from 'react';

interface FAQProps {
  isDarkMode?: boolean;
}

const FAQ_DATA = [
  {
    question: "Is 1$Earning a legit platform?",
    answer: "Absolutely. We are a blockchain-backed fintech company. Every transaction and reward is recorded on a transparent public ledger, ensuring absolute accountability and trust."
  },
  {
    question: "How can I earn $100K from just $1?",
    answer: "The $1 is your access key to multiple earning streams. By consistently completing tasks, engaging with ads, playing games, and participating in the Mudaraba pool, users can scale their earnings significantly over time through our compound ecosystem."
  },
  {
    question: "What is the Mudaraba Pool?",
    answer: "It is an ethical investment pool where users stake a portion of their earnings. The pool is managed to generate profits through ethical fintech ventures, and those profits are shared back with the pool participants."
  },
  {
    question: "How do I withdraw my earnings?",
    answer: "Withdrawals are processed via TRC-20 (USDT) or directly to your bank via Stripe. The minimum withdrawal threshold is $5 to ensure network efficiency."
  },
  {
    question: "Are there any hidden fees?",
    answer: "No. Transparency is our core value. The only fee you pay is the $1 subscription. Network transaction fees (Gas) for blockchain withdrawals are standard and kept to a minimum."
  }
];

const FAQ: React.FC<FAQProps> = ({ isDarkMode }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 ${isDarkMode ? 'text-white' : 'text-black'}`}>
      <div className="text-center mb-16">
        <h1 className="text-3xl lg:text-5xl font-black mb-4">Common Questions</h1>
        <p className="text-gray-400 text-lg lg:text-base px-4">Everything you need to know about ethical earning on our platform.</p>
      </div>

      <div className="space-y-6">
        {FAQ_DATA.map((item, i) => (
          <div key={i} className={`glass rounded-[30px] ${isDarkMode ? 'border-white/5' : 'border-black/5'} overflow-hidden shadow-sm`}>
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full p-8 lg:p-6 flex items-center justify-between text-left transition-colors hover:bg-black/5"
            >
              <span className="text-xl lg:text-lg font-bold">{item.question}</span>
              <span className={`text-brand-yellow transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}>
                <svg className="w-8 h-8 lg:w-6 lg:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </button>
            {openIndex === i && (
              <div className="px-8 pb-8 lg:px-6 lg:pb-6 text-gray-400 text-lg lg:text-base leading-relaxed animate-in slide-in-from-top-4 duration-300 font-medium">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className={`mt-20 glass p-12 lg:p-10 rounded-[40px] text-center ${isDarkMode ? 'border-white/5 bg-white/5' : 'border-black/5 bg-black/5'} hover:border-brand-yellow/20 transition-all`}>
        <h3 className="text-2xl lg:text-xl font-bold mb-4">Still have questions?</h3>
        <p className="text-gray-400 text-xl lg:text-base mb-10 px-4">Our support team is available 24/7 to assist you with any inquiries.</p>
        <button className={`px-10 py-5 ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'} border hover:border-brand-yellow/50 font-bold rounded-2xl transition-all text-xl lg:text-base`}>
          Contact Support
        </button>
      </div>
    </div>
  );
};

export default FAQ;