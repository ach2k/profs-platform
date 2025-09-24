import '../../app/globals.css'
import Navbar2 from "@/components/Navbar"
import HomeBar from '@/components/HomeBar'
import Lessons from '@/components/Lessons'
import Unitbar from '@/components/Unitbar'

export default function frenchLessons() {
  return (
    <div className="bg-[#fafafa]">
      <Navbar2/>
      <HomeBar/>
      <Unitbar/>
      <Lessons/>
      </div>
  )
}
