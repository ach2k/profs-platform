import React from 'react'
import Link from 'next/link'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import "../../../styles/homelayout.css"
import Navbar2 from '@/components/Navbar'
import HomeBar from '@/components/HomeBar'
import Unitbar from '@/components/Unitbar'
import '../../../app/globals.css'
export default function Summary1() {
  return (
    <div className="bg-[#fafafa]">
      <Navbar2/>
      <HomeBar/>
      <Unitbar/>
      <div className='mx-auto max-w-5xl px-2 md:px-6 lg:px-8 pb-4 sidebar-introduction'>

      <h1 className="text-2xl font-bold pb-4">Unit 0 Summary</h1>

<div className='pb-4'>Congratulations on completing Unit 0 of our French language
 course! You&apos;ve taken your first steps in learning French, and it&apos;s time to 
 review and reinforce the knowledge you&apos;ve gained before moving forward. 
 Let&apos;s recap what we&apos;ve covered in Lesson 1 and Lesson 2!</div>
 <h2 className="text-xl font-semibold pb-4">Lesson 1: The Alphabet</h2>

<div className='pb-4'>In Lesson 1, we introduced you to the French alphabet and 
its pronunciation. You learned how to pronounce each letter correctly and
 familiarized yourself with the sounds of the French language. Remember, practice makes perfect,
  so continue to review the alphabet regularly if needed to solidify your understanding.
</div>
<h2 className="text-xl font-semibold pb-4">Lesson 2: Accents & Cedilla</h2>
<div className='pb-4'>Lesson 2 delved into the nuances of accents and the cedilla 
in French. You discovered how accents can change the pronunciation and meaning of words, 
and you learned about the importance of the cedilla in certain letters like &quot;ç.&quot; 
Understanding accents and the cedilla is essential for accurate French pronunciation and comprehension.</div>

<h2 className="text-xl font-semibold pb-4">Moving Forward</h2>
<div className='pb-4'>As you progress in your French learning journey, remember
 to revisit these foundational lessons whenever you need to reinforce your understanding. 
 Don&apos;t hesitate to reach out (on discord or twitter) if you have any questions or need further clarification on any topics covered in Unit 0.</div>

 <h2 className="text-xl font-semibold pb-4">Next Steps</h2>
<div className='pb-4'>Now that you&apos;ve completed Unit 0, get ready to dive deeper 
  into the world of French language by learning how to write sentences in Unit 1. 
  </div>

<div className='pb-4'>Keep up the fantastic work, and bon courage (good luck) on your language learning journey!</div>




<div className="flex justify-between mt-5">
            <Link href="lesson-2" className="px-4 py-2 font-bold text-white bg-blue-500 rounded hover:bg-blue-700"><FaArrowLeft className="inline-block" /> Previous Lesson</Link>
            <Link href="../unit-1" className="px-4 py-2 font-bold text-white bg-blue-500 rounded hover:bg-blue-700">Next Unit <FaArrowRight className="inline-block" /></Link>
        </div>







      </div>
      </div>
  )
}
