'use client'
import { useState } from 'react';
import Link from 'next/link';
import { FaArrowDownLong, FaArrowUpLong } from "react-icons/fa6";
import "../styles/level1.css";

export default function LayoutA1() {
  const [openSection, setOpenSection] = useState(null);

  const handleSectionClick = (index) => {
    setOpenSection(openSection === index ? null : index);
  };

  return (
    <div className='bg-[#ccc] max-w-2xl mx-auto p-1 pt-8' style={{borderRadius:"8px"}}>
      <h1 className="mx-auto max-w-5xl md:px-6 lg:px-8 pb-6 text-center" style={{ fontFamily: "Nunito", color: "gray", fontSize: "130%", fontWeight: 600 }}>
        Level 1 (A1)
      </h1>

      <div className="mx-auto max-w-5xl md:px-6 lg:px-8 overflow-x-auto touch-scroll" style={{ fontFamily: "Nunito", color: "gray", fontSize: "130%", fontWeight: 600 }}>
        {levelData.map((level, index) => (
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
              <span>{level.chapter}</span>
              <span>{openSection === index ? <FaArrowUpLong/> : <FaArrowDownLong/>}</span>
            </div>
            {openSection === index && (
              <div className="p-3 bg-[white] text-[#242424] " style={{borderBottomLeftRadius:"8px", borderBottomRightRadius:"8px"}}>
                <p>{level.sequence}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const levelData = [
  { chapter: 'Chapter 1 : Basics', sequence: ( 
    <div className='level-1'>
    <Link href="/french-lessons/A1/alphabet" className='' >Sequence 1 : The alphabet</Link>
    <Link href="/french-lessons/A1/accents" className='' >Sequence 2 : Accents</Link>
    <Link href="/french-lessons/A1/cedilla" className='' >Sequence 3 : The cedilla</Link>
    <Link href="/french-lessons/A1/graphemes" className='' >Sequence 4 : Graphemes</Link>
     </div>
    ), 
},
{ chapter: 'Chapter 2 : Grammar fundamentals', sequence: ( 
  <div className='level-1'>
  <Link href="/french-lessons/A1/articles" className='' >Sequence 1 : Articles</Link>
  <Link href="/french-lessons/A1/genders" className='' >Sequence 2 : Nouns have genders in French</Link>
  <Link href="/french-lessons/A1/subject-pronouns" className='' >Sequence 3 : Subject pronouns</Link>
  <Link href="/french-lessons/A1/plurals" className='' >Sequence 3 : Plurals*</Link>
  {/* plus de pluriel dans la partie intermediaire */}
   </div>
  ), 
},
{ chapter: 'Chapter 3 : Verbs', sequence: ( 
  <div className='level-1'>
  <Link href="/french-lessons/A1/etre" className='' >Sequence 1 : Verb &apos;Être&apos;</Link>
  <Link href="/french-lessons/A1/avoir" className='' >Sequence 2 : Verb &apos;Avoir&apos;</Link>
  <Link href="/french-lessons/A1/aller" className='' >Sequence 3 : Verb &apos;Aller&apos;</Link>
   </div>
  ), 
},
{ chapter: 'Chapter 4 : Form basic sentences', sequence: ( 
  <div className='level-1'>
  <Link href="/french-lessons/A1/adjectives" className='' >Sequence 1 : Adjectives</Link>
  <Link href="/french-lessons/A1/adverbes" className='' >Sequence 2 : Adverbes</Link>
  <Link href="/french-lessons/A1/phrases" className='' >Sequence 3 : Your first phrase*</Link>
  <Link href="/french-lessons/A1/verbs" className='' >Sequence 4 : Present tense</Link>
  <Link href="/french-lessons/A1/present" className='' >Sequence 5 : More verbs</Link>
  {/*       * : Types of phrases lesson to add       */}
   </div>
  ), 
},
{ chapter: 'Chapter 5 : Common Phrases and Expressions', sequence: ( 
  <div className='level-1'>
  <Link href="/french-lessons/A1/greetings-farewells" className='' >Sequence 1 : Greetings and Farewells</Link>
  <Link href="/french-lessons/A1/conversations" className='' >Sequence 2 : Conversations</Link>
  <Link href="/french-lessons/A1/numbers" className='' >Sequence 3 : Numbers and counting</Link>
  
   </div>
  ), 
},
{ chapter: 'Chapter 6 : Everyday Activities', sequence: ( 
  <div className='level-1'>
  <Link href="/french-lessons/A1/daily-routine" className='' >Sequence 1 : Daily Routine</Link>
  <Link href="/french-lessons/A1/hobbies" className='' >Sequence 2 : Hobbies and Leisure Activities</Link>
  <Link href="/french-lessons/A1/days-months-seasons" className='' >Sequence 3 : Describing Time (days, months, seasons)</Link>
   </div>
  ), 
},
{ chapter: 'Chapter 7 : Family and Relationships', sequence: ( 
  <div className='level-1'>
  <Link href="/french-lessons/A1/family" className='' >Sequence 1 : Talking About Family Members</Link>
  <Link href="/french-lessons/A1/relationships" className='' >Sequence 2 : Describing Relationships</Link>
  <Link href="/french-lessons/A1/about-yourself" className='' >Sequence 3 : Personal Information (age, nationality, etc.)</Link>
   </div>
  ), 
},
{ chapter: 'Chapter 8 : At Home', sequence: ( 
  <div className='level-1'>
  <Link href="/french-lessons/A1/rooms-furniture" className='' >Sequence 1 : Rooms and Furniture</Link>
  <Link href="/french-lessons/A1/chores" className='' >Sequence 2 : Household Chores</Link>
  <Link href="/french-lessons/A1/describing-home" className='' >Sequence 3 : Describing Your Home</Link>
   </div>
  ), 
},
{ chapter: 'Chapter 9 : Travel and Transportation', sequence: ( 
  <div className='level-1'>
  <Link href="/french-lessons/A1/trip-planning" className='' >Sequence 1 : Planning a Trip</Link>
  <Link href="/french-lessons/A1/transports" className='' >Sequence 2 : Modes of Transportation</Link>
  <Link href="/french-lessons/A1/directions" className='' >Sequence 3 : Asking for and Giving Directions</Link>
   </div>
  ), 
},
{ chapter: 'Chapter 10 : Final chapter', sequence: ( 
  <div className='level-1'>
  <Link href="/french-lessons/A1/verbs" className='' >Sequence 1 : Revisions with Simple Dialogues</Link>
  <Link href="/french-lessons/A1/verbs" className='' >Sequence 2 : Colors</Link>
  <Link href="/french-lessons/A1/verbs" className='' >Sequence 3 : More verbs</Link>
   </div>


  ), 
},
];
