import '../../../app/globals.css'
import React from 'react'
import Navbar2 from "@/components/Navbar"
import HomeBar from '@/components/HomeBar'
import Unitbar from '@/components/Unitbar'
import Unit3 from '@/components/Unit3'

export default function frenchLessons() {
  return (
    <div className="bg-[#fafafa]">
      <Navbar2/>
      <HomeBar/>
      <Unitbar/>
      <Unit3/>
      </div>
  )
}