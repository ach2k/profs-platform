import '../../app/globals.css'
import Navbar2 from '@/components/Navbar'
import HomeBar from '@/components/HomeBar'
import Unitbar from '@/components/Unitbar'
import JeuxMain from '@/components/JeuxMain'
import LoupGarou from '@/components/LoupGarou'

export default function JeuxPage() {
  return (
    <div className="bg-[#fafafa] min-h-screen">
      <Navbar2 />
      <HomeBar />
      <Unitbar />
      <LoupGarou />
    </div>
  )
}
