'use client'
import Link from "next/link"
import { countries } from 'country-flag-icons'
import "../styles/navbar.css"

import Image from "next/image";

export default function About() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">About Us</h1>
      <p className="mb-8">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla gravida posuere justo, eu auctor metus efficitur sit amet. Vivamus non metus nec justo rhoncus scelerisque.
      </p>

      <div className="flex flex-wrap justify-between">
        
    

      <div className="w-full md:w-1/2 pr-4 mb-8">
    <div className="text-center mb-4"> 
        <div className="rounded-full bg-gray-300 overflow-hidden border-2 border-grey" style={{ width: '96px', height: '96px', margin: '0 auto' }}>
            <Image src="/143.jpg" alt="french bunny" loading="lazy" width={96} height={96} className="rounded-full"/>
        </div>
    </div>
    <h2 className="text-xl font-semibold mb-2 text-center"> 
        <div className="flex items-center justify-center"> 
            <span className="pr-2" style={{ display: "inline-block" }}>
                <Image src="http://purecatamphetamine.github.io/country-flag-icons/3x2/NL.svg" alt="Netherlands" width={24} height={16} />
            </span>
            <span>Achraf Bourarach</span>
        </div>
    </h2>
    <div className="text-center"> 
        <p className="mt-4">
            <i>Software Developer, French Teacher - Studied 10 languages (Dutch, French, Arabic, Korean, Japanese, English, Spanish, Indonesian, Javanese, Mandarin)</i>
        </p>
    </div>
</div>


        



<div className="w-full md:w-1/2 pr-4 mb-8">
    <div className="text-center mb-4"> 
        <div className="rounded-full bg-gray-300 overflow-hidden border-2 border-grey" style={{ width: '96px', height: '96px', margin: '0 auto' }}>
            <Image src="/achbagi.jpg" alt="french bunny" loading="lazy" width={96} height={96} className="rounded-full"/>
        </div>
    </div>
    <h2 className="text-xl font-semibold mb-2 text-center"> 
        <div className="flex items-center justify-center"> 
            <span className="pr-2" style={{ display: "inline-block" }}>
                <Image src="http://purecatamphetamine.github.io/country-flag-icons/3x2/US.svg" alt="US" width={24} height={16} />
            </span>
            <span>Nafi</span>
        </div>
    </h2>
    <div className="text-center"> 
        <p className="mt-4">
            <i>Software Engineer</i>
        </p>
    </div>
</div>



        

<div className="w-full md:w-1/2 pr-4 mb-8">
    <div className="text-center mb-4"> 
        <div className="rounded-full bg-gray-300 overflow-hidden border-2 border-grey" style={{ width: '96px', height: '96px', margin: '0 auto' }}>
            <Image src="/achbagi.jpg" alt="french bunny" loading="lazy" width={96} height={96} className="rounded-full"/>
        </div>
    </div>
    <h2 className="text-xl font-semibold mb-2 text-center"> 
        <div className="flex items-center justify-center"> 
            <span className="pr-2" style={{ display: "inline-block" }}>
                <Image src="http://purecatamphetamine.github.io/country-flag-icons/3x2/DO.svg" alt="DO" width={24} height={16} />
            </span>
            <span>Bella</span>
        </div>
    </h2>
    <div className="text-center"> 
        <p className="mt-4">
            <i>French Teacher</i>
        </p>
    </div>
</div>


            
        
        
      </div>
      
    </div>
  );
}

 
    // Additional information is available in the booking section, accessible by<Link href='/teacher-booking' style={{fontWeight: "600",  color:"#2196F3"}}> clicking here.</Link>
  
