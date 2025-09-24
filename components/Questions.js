'use client'
import { useState } from 'react';
import Link from 'next/link';

export default function Questions() {
  const [openSection, setOpenSection] = useState(null);

  const handleSectionClick = (index) => {
    setOpenSection(openSection === index ? null : index);
  };

  return (
    <div className='bg-[#ccc] max-w-5xl mx-auto p-1 pt-8' style={{borderRadius:"8px"}}>
      <h1 className="mx-auto max-w-5xl md:px-6 lg:px-8 pb-6 text-center" style={{ fontFamily: "Nunito", color: "gray", fontSize: "130%", fontWeight: 600 }}>
        Frequently Asked Questions
      </h1>

      <div className="mx-auto max-w-5xl md:px-6 lg:px-8 overflow-x-auto touch-scroll" style={{ fontFamily: "Nunito", color: "gray", fontSize: "130%", fontWeight: 600 }}>
        {faqData.map((faq, index) => (
          <div key={index} className="mb-4">
            <div
              className="cursor-pointer flex justify-between items-center bg-[white] p-3"
              onClick={() => handleSectionClick(index)}
              style={{
                borderBottomRightRadius: openSection === index ? "0px" : "8px",
                borderTopRightRadius: "8px",
                borderBottomLeftRadius: openSection === index ? "0px" : "8px",
                borderTopLeftRadius: "8px",
              }}
            >
              <span>{faq.question}</span>
              <span>{openSection === index ? '-' : '+'}</span>
            </div>
            {openSection === index && (
              <div className="p-3 bg-[white] text-[#242424] " style={{borderBottomLeftRadius:"8px", borderBottomRightRadius:"8px"}}>
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const faqData = [
  { question: 'How does an online class session work with you and what do you teach ?', answer: ( 
    <p>An online session with me is hold in Zoom. A link will be sent a few minutes before the start of each lesson. 
    </p> 
    ), 
},
{ question: 'What are the prices for a lesson ?', answer: ( 
    <p>
      {/* Depending on if it's a private or a group lesson, the prices vary : */}

        {/* <br/> */}
        A private lesson (60 min) : 35 €.
        <br/>
        A group lesson with 2-6 students (90 min) : 20 € / person.<br/>
        Be sure to check out our  <Link className='text-[#2196F3]' href='https://discord.gg/a3Rms9MNCu' target="_blank" rel="noopener noreferrer">Discord</Link> for discounts (7 € lessons are currently available).
    </p> 
    ), 
},
{ question: 'How does the payment process function ?', answer: ( 
    <p>Payments are done through PayPal.
    </p> 
    ), 
},
{ question: 'Can I cancel a lesson ?', answer: ( 
    <p>It is possible to reschedule a one-to-one lesson once if you notify us at least a day before.
        <br/>
        Group lessons can&apos;t be canceled but the Zoom lesson is recorded and can be watched later.
    </p> 
    ), 
},
  // Add more FAQ items as needed
];
