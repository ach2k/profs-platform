import React from 'react';
import '../styles/homelayout.css'
import Image from 'next/image';
import Link from 'next/link';
export default function Unit6() {
  return (
    <div className='mx-auto max-w-5xl px-2 md:px-6 lg:px-8 pb-4 sidebar-introduction'>

<div className="flex gap-4 items-center pb-6 flex-col md:flex-row md:items-center bg-[#ffcdcd]  mb-4 p-4 rounded">
      <div className="hidden md:block">
        <Image src="/hert.png" alt="french bunny" loading="lazy" height={200} width={300} className=''/>
      </div>
      <div className='hert'>
        <p className=''>Welcome to Unit 0, your gateway to French language basics! 
          In this introductory unit, you&apos;ll embark on your journey to mastering French with ease.
          Drawing from my experience in learning seven languages, 
          I&apos;ve tailored these lessons to address common challenges learners face, 
          ensuring a smooth and (hopefully) enjoyable learning experience.
        </p>
      </div>
      
    </div>
<div className=''>
<div className='lesson-block'><div className='mini-lesson-block items-center rounded'>
  <Image src="/bird.png" alt="french bunny" loading="lazy" height={200} width={100}/>
      Unit 0 — Lesson 1 <br/> The Alphabet</div>
<Link href="/french-lessons/unit-0/lesson-1" style={{color:"#9D4D5D"}}>Lesson 1 :</Link> Let&apos;s kickstart your learning journey by acquainting you with the French alphabet and its pronunciation.</div>
</div>
<div>
<div className='lesson-block'><div className='mini-lesson-block items-center rounded'>
<Image src="/bunny.png" alt="french bunny" loading="lazy" height={200} width={100}/>
  Unit 0 — Lesson 2 <br/> Accents and the Cedilla</div>

  <Link href="/french-lessons/unit-0/lesson-1" style={{color:"#9D4D5D"}}>Lesson 2 :</Link> Discover the nuances of accents and the cedilla, essential elements that enhance French letters. This lesson is concise yet crucial.</div>
</div>
<div className=''>
<div className='lesson-block'><div className='mini-lesson-block items-center rounded'>
<Image src="/bear.png" alt="french bunny" loading="lazy" height={200} width={100}/>
  Unit 0 — Lesson 3 <br/> Graphemes</div>
  <Link href="/french-lessons/unit-0/lesson-1" style={{color:"#9D4D5D"}}>Lesson 3 :</Link> Consider this bonus lesson as your final touch, where you&apos;ll grasp the pronunciation of various graphemes, refining your language skills further.</div>
</div>
<div>
<div className='lesson-block last-lesson-block'><div className='mini-lesson-block items-center rounded'>
<Image src="/star.png" alt="french bunny" loading="lazy" height={200} width={100} className='pr-4'/>
  Unit 0 — Summary</div>
  <Link href="/french-lessons/unit-0/lesson-1" style={{color:"#9D4D5D"}}>Unit summary :</Link> Review and reinforce your newfound knowledge before diving into the next unit. It&apos;s time to celebrate your progress!</div>
</div>
<div>
Feel free to suggest any specific phrases or words you&apos;d like to refine further!
</div>
    </div>
  )
}

  