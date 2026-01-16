import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqData } from '../data/mockData';

const FAQPage = () => {
  const [openItem, setOpenItem] = useState(null);

  const toggleItem = (category, index) => {
    const key = `${category}-${index}`;
    setOpenItem(openItem === key ? null : key);
  };

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold tracking-wider text-center mb-4">
          QUESTIONS FRÉQUENTES
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Trouvez rapidement des réponses à vos questions
        </p>

        <div className="space-y-8">
          {faqData.map((section) => (
            <div key={section.category}>
              <h2 className="text-2xl font-bold tracking-wider mb-4">{section.category}</h2>
              <div className="space-y-2">
                {section.questions.map((item, index) => {
                  const key = `${section.category}-${index}`;
                  const isOpen = openItem === key;

                  return (
                    <div key={index} className="border border-gray-200">
                      <button
                        onClick={() => toggleItem(section.category, index)}
                        className="w-full flex justify-between items-center p-4 text-left hover:bg-gray-50 transition-colors"
                      >
                        <span className="font-medium">{item.question}</span>
                        <ChevronDown
                          className={`w-5 h-5 flex-shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="p-4 pt-0 text-gray-600 text-sm">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-gray-50 p-8">
          <h3 className="text-xl font-bold tracking-wider mb-4">
            Vous ne trouvez pas de réponse ?
          </h3>
          <p className="text-gray-600 mb-6">
            Notre équipe est disponible pour vous aider
          </p>
          <a
            href="/contact"
            className="inline-block bg-black text-white px-8 py-3 text-sm font-medium tracking-wider hover:bg-gray-800 transition-colors"
          >
            NOUS CONTACTER
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
