
import Link from "next/link"
export default function Booking() {
  return (
    <div className=" max-w-xl mx-auto">
        <div className="bg-[#ccc] " style={{fontWeight:"500", borderRadius:"8px", padding:"30px"}}>
            <div className="bg-[white] text-[gray]" style={{padding:"10px", borderRadius:"8px"}}>Did you know that it&apos;s possible to simply have fun while practicing and improving your spoken French ?<br/>
            Join our Discord server and find out what types of lessons we offer and the pricing&apos;s for each one of them by clicking <Link className="text-[#2196F3]"href="https://discord.gg/a3Rms9MNCu" target="_blank" rel="noopener noreferrer">here</Link> ! 
            </div>
            
        </div>
    </div>
  )
}
