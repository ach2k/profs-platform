'use client';

import Image from 'next/image';
import { VscSettings } from 'react-icons/vsc';
import '../styles/homelayout.css';
import { AiOutlineClockCircle, AiOutlineLeftCircle, AiOutlineRightCircle } from 'react-icons/ai';
import { BsFillCircleFill } from 'react-icons/bs';
import Link from 'next/link';
import React, { useState } from 'react';
import { MdOutlineReadMore } from 'react-icons/md';

export default function HomeLayout() {
  const [count, setCount] = useState(1);

  const handleNext = () => setCount((prev) => (prev === 3 ? 1 : prev + 1));
  const handlePrevious = () => setCount((prev) => (prev === 1 ? 3 : prev - 1));

  return (
    <div className="grid grid-cols-3 grid-rows-3 gap-4 mx-auto max-w-5xl px-2 md:px-6 lg:px-8 mb-16">

      {/* SLIDE 1 */}
      {count === 1 && (
        <div className="col-span-2 row-span-2 bg-gray-200 p-4 rounded-md first-box">
          <div className="flex">
            {/* Puces */}
            <span className="display1-title">
              <ul className="mt-8">
                <li>
                  <button
                    className={`bg-[#9D4D5D] hover:text-[#9D4D5D] text-gray-300 font-bold box-buttons rounded-full ${
                      count === 1 ? 'text-[#9D4D5D] flash-animation' : ''
                    }`}
                    onClick={() => setCount(1)}
                  />
                </li>
                <li>
                  <button
                    className={`bg-gray-300 hover:text-[#9D4D5D] text-gray-300 font-bold box-buttons rounded-full ${
                      count === 2 ? 'text-[#9D4D5D]' : ''
                    }`}
                    onClick={() => setCount(2)}
                  />
                </li>
                <li>
                  <button
                    className={`bg-gray-300 hover:text-[#9D4D5D] text-gray-300 font-bold box-buttons rounded-full ${
                      count === 3 ? 'text-[#9D4D5D]' : ''
                    }`}
                    onClick={() => setCount(3)}
                  />
                </li>
              </ul>
            </span>

            <div className="mt-8">
              <span className="box1-title display1-title article-1-css">
                Apprenez efficacement<br />avec un chemin tout tracé&nbsp;!
              </span>
              <Link href="#">
                <button className="flex rounded text-xs bg-[#9D4D5D] text-white pr-4 py-2 my-2">
                  <MdOutlineReadMore className="text-base mx-2" />
                  En savoir plus
                </button>
              </Link>
            </div>
          </div>

          {/* Profil */}
          <div className="display1-profile">
            <span className="profile-picture">
              <Image src="/FM.jpg" alt="Photo de profil" loading="lazy" height={255} width={263} />
            </span>
            <div className="profile-name">
              Achraf
              <div className="profile-details flex">
                7&nbsp;juillet&nbsp;2023 <span className="bsfill"><BsFillCircleFill /></span>
                <span className="profile-clock"><AiOutlineClockCircle /></span> 2&nbsp;min
              </div>
            </div>
          </div>

          {/* Flèches */}
          <div className="box1-outlines">
            <button aria-label="précédent" className="box1-outline-previous" onClick={handlePrevious}>
              <AiOutlineLeftCircle />
            </button>
            <button aria-label="suivant" className="box1-outline-next" onClick={handleNext}>
              <AiOutlineRightCircle />
            </button>
          </div>
        </div>
      )}

      {/* SLIDE 2 */}
      {count === 2 && (
        <div className="col-span-2 row-span-2 bg-gray-200 p-4 rounded-md first-box-2">
          <div className="flex">
            <span className="display1-title">
              <ul className="mt-8">
                <li>
                  <button
                    className={`bg-gray-300 text-gray-300 font-bold box-buttons rounded-full ${
                      count === 1 ? 'text-[#9D4D5D]' : ''
                    }`}
                    onClick={() => setCount(1)}
                  />
                </li>
                <li>
                  <button
                    className={`bg-[#9D4D5D] text-gray-300 font-bold box-buttons rounded-full ${
                      count === 2 ? 'text-[#9D4D5D] flash-animation' : ''
                    }`}
                    onClick={() => setCount(2)}
                  />
                </li>
                <li>
                  <button
                    className={`bg-gray-300 text-gray-300 font-bold box-buttons rounded-full ${
                      count === 3 ? 'text-[#9D4D5D]' : ''
                    }`}
                    onClick={() => setCount(3)}
                  />
                </li>
              </ul>
            </span>

            <div className="mt-8">
              <span className="box1-title display1-title article-2-css">
                Comment améliorer ma prononciation&nbsp;?
              </span>
              <Link href="#">
                <button className="flex rounded text-xs bg-[#9D4D5D] text-white pr-4 py-2 my-2">
                  <MdOutlineReadMore className="text-base mx-2" />
                  En savoir plus
                </button>
              </Link>
            </div>
          </div>

          <div className="display1-profile">
            <span className="profile-picture">
              <Image src="/FM.jpg" alt="Photo de profil" loading="lazy" height={255} width={263} />
            </span>
            <div className="profile-name">
              Achraf
              <div className="profile-details flex">
                7&nbsp;juillet&nbsp;2023 <span className="bsfill"><BsFillCircleFill /></span>
                <span className="profile-clock"><AiOutlineClockCircle /></span> 2&nbsp;min
              </div>
            </div>
          </div>

          <div className="box1-outlines">
            <button aria-label="précédent" className="box1-outline-previous" onClick={handlePrevious}>
              <AiOutlineLeftCircle />
            </button>
            <button aria-label="suivant" className="box1-outline-next" onClick={handleNext}>
              <AiOutlineRightCircle />
            </button>
          </div>
        </div>
      )}

      {/* SLIDE 3 */}
      {count === 3 && (
        <div className="col-span-2 row-span-2 bg-gray-200 p-4 rounded-md first-box-3">
          <div className="flex">
            <span className="display1-title">
              <ul className="mt-8">
                <li>
                  <button
                    className={`bg-gray-300 text-gray-300 font-bold box-buttons rounded-full ${
                      count === 1 ? 'text-[#9D4D5D]' : ''
                    }`}
                    onClick={() => setCount(1)}
                  />
                </li>
                <li>
                  <button
                    className={`bg-gray-300 text-gray-300 font-bold box-buttons rounded-full ${
                      count === 2 ? 'text-[#9D4D5D]' : ''
                    }`}
                    onClick={() => setCount(2)}
                  />
                </li>
                <li>
                  <button
                    className={`bg-[#9D4D5D] text-gray-300 font-bold box-buttons rounded-full ${
                      count === 3 ? 'text-[#9D4D5D] flash-animation' : ''
                    }`}
                    onClick={() => setCount(3)}
                  />
                </li>
              </ul>
            </span>

            <div className="mt-8">
              <span className="box1-title display1-title article-1-css article-3-css">
                Votre dictionnaire & carnet personnels
              </span>
              <Link href="#">
                <button className="flex rounded text-xs bg-[#9D4D5D] text-white pr-4 py-2 my-2">
                  <MdOutlineReadMore className="text-base mx-2" />
                  En savoir plus
                </button>
              </Link>
            </div>
          </div>

          <div className="display1-profile">
            <span className="profile-picture">
              <Image src="/FM.jpg" alt="Photo de profil" loading="lazy" height={255} width={263} />
            </span>
            <div className="profile-name">
              Achraf
              <div className="profile-details flex">
                7&nbsp;juillet&nbsp;2023 <span className="bsfill"><BsFillCircleFill /></span>
                <span className="profile-clock"><AiOutlineClockCircle /></span> 2&nbsp;min
              </div>
            </div>
          </div>

          <div className="box1-outlines">
            <button aria-label="précédent" className="box1-outline-previous" onClick={handlePrevious}>
              <AiOutlineLeftCircle />
            </button>
            <button aria-label="suivant" className="box1-outline-next" onClick={handleNext}>
              <AiOutlineRightCircle />
            </button>
          </div>
        </div>
      )}

      {/* Colonne outils (desktop) */}
      <div className="col-span-1 row-span-3 p-4 max-w-xs bg-[#f9f3f4] rounded-md hidden md:block ekstra">
        <span className="sidebar-icon"><VscSettings /></span>
        <span className="text-2xl text-[#718096] font-bold sidebar-text">Outils pédagogiques intégrés</span>
        <br />
        <span className="sidebar-introduction">
          En complément du syllabus, nous proposons des outils simples et efficaces pour gagner du temps et
          renforcer l’apprentissage en classe, sans téléphone ni application.
        </span>
        <br />
        <ul className="pt-4">
          <li className="layout-list">
            <span className="sidebar-elements sidebar-element">
              <span className="sidebar-dot"><BsFillCircleFill /></span>Jeux pédagogiques
            </span>
          </li>
          <li className="layout-list">
            <span className="sidebar-elements sidebar-element">
              <span className="sidebar-dot"><BsFillCircleFill /></span>Exercices imprimables
            </span>
          </li>
          <li className="layout-list">
            <span className="sidebar-elements sidebar-element">
              <span className="sidebar-dot"><BsFillCircleFill /></span>Corrigés enseignants
            </span>
          </li>
          <li className="layout-list">
            <span className="sidebar-elements sidebar-element">
              <span className="sidebar-dot"><BsFillCircleFill /></span>Dictionnaire personnalisable
            </span>
          </li>
        </ul>
        <br />
        <button className="rounded-full bg-[#9D4D5D] p-3 px-8 sidebar-button text-[#f9f3f4] font-bold">
          En apprendre plus
        </button>
      </div>

      {/* Bandeau Discord */}
      <div className="col-span-2 row-span-1 p-4 rounded-md third-box text-center">
        <span>Rejoignez notre Discord pour discuter directement avec nos enseignants.</span>
        <br /><br />
        <Link
          href="https://discord.gg/a3Rms9MNCu"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#242424] px-8 py-3 text-[#ccc] font-bold rounded-md hover:opacity-90"
        >
          Rejoindre maintenant
        </Link>
      </div>

      {/* Colonne outils (mobile) */}
      <div className="mx-auto col-span-3 md:col-span-1 row-span-3 pb-4 bg-[#f9f3f4] rounded-md md:hidden">
        <span className="sidebar-introduction">
          En plus de notre feuille de route, profitez d’outils pour améliorer votre efficacité&nbsp;!
        </span>
        <br />
        <div className="container text-center">
          <ul className="pt-4 inline-block">
            <li className="layout-list">
              <span className="sidebar-elements sidebar-element">
                <span className="sidebar-dot"><BsFillCircleFill /></span>Feedbacks
              </span>
            </li>
            <li className="layout-list">
              <span className="sidebar-elements sidebar-element">
                <span className="sidebar-dot"><BsFillCircleFill /></span>Carnet de notes
              </span>
            </li>
            <li className="layout-list">
              <span className="sidebar-elements sidebar-element">
                <span className="sidebar-dot"><BsFillCircleFill /></span>Exercices intégrés
              </span>
            </li>
            <li className="layout-list">
              <span className="sidebar-elements sidebar-element">
                <span className="sidebar-dot"><BsFillCircleFill /></span>Dictionnaire perso
              </span>
            </li>
          </ul>
        </div>
        <br />
        <button className="rounded-full bg-[#9D4D5D] p-3 px-8 sidebar-button text-[#f9f3f4] font-bold">
          En apprendre plus
        </button>
      </div>
    </div>
  );
}
