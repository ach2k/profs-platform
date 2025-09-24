import '../app/globals.css'
import Navbar2 from "@/components/Navbar"
import HomeBar from '@/components/HomeBar'
import Exercices from '@/pages/exercices'

export default function frenchExercices() {
  return (
    <div className="bg-[#fafafa]">
      <Navbar2/>
      <HomeBar/>
      <Exercices/>
      </div>
  )
}
