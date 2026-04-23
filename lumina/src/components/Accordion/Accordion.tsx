import { useState } from 'react';
import './Accordion.scss';

interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

export const Accordion = ({ items }: { items: AccordionItem[] }) => {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="accordion" role="list">
      {items.map((item) => (
        <div key={item.id} className={`accordion__item ${openId === item.id ? 'is-open' : ''}`} role="listitem">
          <button 
            className="accordion__trigger" 
            aria-expanded={openId === item.id} 
            onClick={() => setOpenId(prev => prev === item.id ? null : item.id)}
          >
            {item.question}
            <span className="accordion__icon" aria-hidden="true">+</span>
          </button>
          <div className="accordion__body" role="region">
            <div className="accordion__body-inner">
              <p>{item.answer}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};