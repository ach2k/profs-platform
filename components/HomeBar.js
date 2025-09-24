// use client?
import Link from "next/link";
import "../styles/homebar.css"; 
import { BiSolidBookBookmark } from "react-icons/bi";
import { VscBroadcast, VscExtensions, VscLibrary } from "react-icons/vsc";

export default function HomeBar() {
  return (
    <div className="mx-auto max-w-5xl pt-8 justify-center">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
        <Link href="/french-lessons">
          <div className="p-3 rounded-md li-homebar flex flex-col items-center">
            <span className="homebar-icons"><VscLibrary/></span>
            <span>Leçons</span>
          </div>
        </Link>
        <Link href="/jeux">
          <div className="p-3 rounded-md li-homebar special-bar flex flex-col items-center">
            <span className="homebar-icons"><VscExtensions/></span>
            <span>Jeux</span>
          </div>
        </Link>
        <Link href="/exercices">
          <div className="p-3 rounded-md li-homebar flex flex-col items-center">
            <span className="homebar-icons"><BiSolidBookBookmark/></span>
            <span>Exercices</span>
          </div>
        </Link>
        <Link href="/social-blog">
          <div className="p-3 rounded-md li-homebar flex flex-col items-center">
            <span className="homebar-icons"><VscBroadcast /></span>
            <span>Blog</span>
          </div>
        </Link>
      </div>
    </div>
  );
}


