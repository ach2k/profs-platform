import '../../../app/globals.css'
import React from 'react'
import Navbar2 from "@/components/Navbar"
import HomeBar from '@/components/HomeBar'
import Unitbar from '@/components/Unitbar'
import Unit2 from '@/components/Unit2'

export default function frenchLessons() {
  return (
    <div className="bg-[#fafafa]">
      <Navbar2/>
      <HomeBar/>
      <Unitbar/>
      <Unit2/>
      </div>
  )
}