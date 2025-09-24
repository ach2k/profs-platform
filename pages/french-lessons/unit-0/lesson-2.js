import React from 'react';
import Navbar2 from '@/components/Navbar';
import "../../../styles/homelayout.css";
import '../../../app/globals.css';
import HomeBar from '@/components/HomeBar';
import Unitbar from '@/components/Unitbar';
import { FaArrowLeft, FaArrowRight, FaPlayCircle } from 'react-icons/fa';
import { useState } from 'react';
import Link from 'next/link';

export default function AccentsCedilla() {
  const [listenAlphabet, setListenAlphabet] = useState(false);

  return (
    <div className="bg-[#fafafa]">
      <Navbar2 />
      <HomeBar />
      <Unitbar />
      <div className="max-w-5xl px-2 pb-4 mx-auto md:px-6 lg:px-8 sidebar-introduction">
        <h1 className="mb-4 text-2xl font-bold">Lesson 2 : Accents and Cedilla</h1>
        <p className="mb-4">In this lesson, we will cover the accents and the cedilla in French. These diacritical marks are essential for understanding pronunciation.</p>

        <div className="mb-6">
          <h2 className="mb-2 text-xl font-semibold">Accents</h2>
          <p>Accents change the pronunciation of a word and are important in French. Let&apos;s look at the three most common accents: é, è, and à.</p>

          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="p-4 border border-gray-300 rounded-md">
              <h3 className="mb-2 text-lg font-semibold">é</h3>
              <p className='pb-2'>Words with é have the accent going up, such as :</p>
              <div className="flex items-center">
                {/* Play button */}
                <button className="mr-2">
                  <FaPlayCircle />
                </button>
                {/* Word */}
                <span>café</span>
              </div>
              {/* Translation */}
              <p className="text-gray-500">Coffee</p>
              <div className="flex items-center">
                {/* Play button */}
                <button className="mr-2">
                  <FaPlayCircle />
                </button>
                {/* Word */}
                <span>café</span>
              </div>
              {/* Translation */}
              <p className="text-gray-500">Coffee</p>
              <div className="flex items-center">
                {/* Play button */}
                <button className="mr-2">
                  <FaPlayCircle />
                </button>
                {/* Word */}
                <span>café</span>
              </div>
              {/* Translation */}
              <p className="text-gray-500">Coffee</p>
              <div className="flex items-center">
                {/* Play button */}
                <button className="mr-2">
                  <FaPlayCircle />
                </button>
                {/* Word */}
                <span>café</span>
              </div>
              {/* Translation */}
              <p className="text-gray-500">Coffee</p>
              <div className="flex items-center">
                {/* Play button */}
                <button className="mr-2">
                  <FaPlayCircle />
                </button>
                {/* Word */}
                <span>café</span>
              </div>
              {/* Translation */}
              <p className="text-gray-500">Coffee</p>
            </div>
            <div className="p-4 border border-gray-300 rounded-md">
              <h3 className="mb-2 text-lg font-semibold">è</h3>
              {/* Words with è */}
              <p className='pb-2'>Words with è have the accent going down, such as :</p>
              <div className="flex items-center">
                {/* Play button */}
                <button className="mr-2">
                  <FaPlayCircle />
                </button>
                {/* Word */}
                <span>café</span>
              </div>
              {/* Translation */}
              <p className="text-gray-500">Coffee</p>
              <div className="flex items-center">
                {/* Play button */}
                <button className="mr-2">
                  <FaPlayCircle />
                </button>
                {/* Word */}
                <span>café</span>
              </div>
              {/* Translation */}
              <p className="text-gray-500">Coffee</p>
              <div className="flex items-center">
                {/* Play button */}
                <button className="mr-2">
                  <FaPlayCircle />
                </button>
                {/* Word */}
                <span>café</span>
              </div>
              {/* Translation */}
              <p className="text-gray-500">Coffee</p>
              <div className="flex items-center">
                {/* Play button */}
                <button className="mr-2">
                  <FaPlayCircle />
                </button>
                {/* Word */}
                <span>café</span>
              </div>
              {/* Translation */}
              <p className="text-gray-500">Coffee</p>
              <div className="flex items-center">
                {/* Play button */}
                <button className="mr-2">
                  <FaPlayCircle />
                </button>
                {/* Word */}
                <span>café</span>
              </div>
              {/* Translation */}
              <p className="text-gray-500">Coffee</p>
            </div>
            <div className="p-4 border border-gray-300 rounded-md">
              <h3 className="mb-2 text-lg font-semibold">à</h3>
              {/* Words with à */}
              <p>Words with à are a few, but can be used a lot :</p>
              <div className="flex items-center">
                {/* Play button */}
                <button className="mr-2">
                  <FaPlayCircle />
                </button>
                {/* Word */}
                <span>café</span>
              </div>
              {/* Translation */}
              <p className="text-gray-500">Coffee</p>
              <div className="flex items-center">
                {/* Play button */}
                <button className="mr-2">
                  <FaPlayCircle />
                </button>
                {/* Word */}
                <span>café</span>
              </div>
              {/* Translation */}
              <p className="text-gray-500">Coffee</p>
              <div className="flex items-center">
                {/* Play button */}
                <button className="mr-2">
                  <FaPlayCircle />
                </button>
                {/* Word */}
                <span>café</span>
              </div>
              {/* Translation */}
              <p className="text-gray-500">Coffee</p>
              <div className="flex items-center">
                {/* Play button */}
                <button className="mr-2">
                  <FaPlayCircle />
                </button>
                {/* Word */}
                <span>café</span>
              </div>
              {/* Translation */}
              <p className="text-gray-500">Coffee</p>
              <div className="flex items-center">
                {/* Play button */}
                <button className="mr-2">
                  <FaPlayCircle />
                </button>
                {/* Word */}
                <span>café</span>
              </div>
              {/* Translation */}
              <p className="text-gray-500">Coffee</p>
            </div>
          </div>
        </div>

        {/* Cedilla section */}
        <div>
          <h2 className="mb-2 text-xl font-semibold">Cedilla</h2>
          {/* Cedilla content */}
        </div>

        
        <p className="mt-6">That&apos;s all for this lesson. Understanding these accents and the cedilla will greatly improve your French pronunciation.</p>
        <div className="flex justify-between mt-5">
            <Link href="lesson-1" className="px-4 py-2 font-bold text-white bg-blue-500 rounded hover:bg-blue-700"><FaArrowLeft className="inline-block" /> Previous Lesson</Link>
            <Link href="summary" className="px-4 py-2 font-bold text-white bg-blue-500 rounded hover:bg-blue-700">Summary <FaArrowRight className="inline-block" /></Link>
        </div>
      </div>
    </div>
  );
}







