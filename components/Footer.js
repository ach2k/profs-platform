import { FaTwitter, FaYoutube, FaDiscord } from "react-icons/fa";
import Link from "next/link";

const Footer = () => {
    return (
      <footer className="max-w-5xl mx-auto footer p-4 flex justify-between items-center">
        <div className="text-[gray]" style={{fontWeight:"400"}}>
          <p style={{fontSize:"12px"}}>&copy; {new Date().getFullYear()} "Le Français et Moi" - All rights reserved</p>
          <p style={{fontSize:"12px", marginLeft:"5px"}}>Business inquiries: contact@fmastery.com</p>
        </div>
        <div>
  <p className="flex items-center"><Link href="https://twitter.com/achraf_2k" className="flex items-center" target="_blank" rel="noopener noreferrer"><FaTwitter className="mr-2 text-[#1DA1F2]" /> <span style={{fontWeight:"500", color:"gray"}}>Twitter</span></Link></p>
  <p className="flex items-center"><Link href="https://discord.gg/a3Rms9MNCu" className="flex items-center" target="_blank" rel="noopener noreferrer"><FaDiscord className="mr-2 text-[#7289d9]"/> <span style={{fontWeight:"500", color:"gray"}}>Discord</span></Link></p>
  <p className="flex items-center"><Link href="https://www.youtube.com/@F_Mastery" className="flex items-center" target="_blank" rel="noopener noreferrer"><FaYoutube className="mr-2 text-[#9D4D5D]"/> <span style={{fontWeight:"500", color:"gray"}}>Youtube</span></Link></p>
  
  {/* Add more content as needed */}
        </div>
      </footer>
    );
  };
  
  export default Footer;