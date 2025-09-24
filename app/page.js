"use client";
import Navbar2 from "@/components/Navbar";
import HomeBar from '@/components/HomeBar';
import HomeLayout from "@/components/HomeLayout";
import Footer from "@/components/Footer.js";
import Unitbar from "@/components/Unitbar";
import Introduction from "@/components/Introduction";
import Introduction2 from "@/components/Introduction2";


export default function Home() {
  return (
    <>
      <div className="bg-[#fafafa]">
        <Navbar2 />
        <HomeBar />
        <Unitbar/>
        <Introduction/>
        <HomeLayout />
        {/* <Introduction2/> */}
        <Footer />
      </div>
    </>
  );
}
