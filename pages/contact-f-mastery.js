import React from 'react'
import '../app/globals.css'
import Navbar2 from "@/components/Navbar"
import HomeBar from '@/components/HomeBar'
import Contact from '@/components/sendEmail'

export default function contact() {
  return (
    <div>

<Navbar2/>
      <HomeBar/>
      <div className='pt-8'><Contact/></div>
    </div>)
}
