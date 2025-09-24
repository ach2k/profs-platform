// pages/french-lessons/unit-1/lesson-5.js
import '../../../app/globals.css';
import '../../../styles/homelayout.css';
import Navbar2 from '@/components/Navbar';
import HomeBar from '@/components/HomeBar';
import Unitbar from '@/components/Unitbar';
import ManualSection from '@/components/ManualSection';
import ManualCallout from '@/components/ManualCallout';
import { useState } from 'react';
import Link from 'next/link';

export default function Lesson5() {
  // Toggles
  const [showCO, setShowCO] = useState(false);       // CO: questions
  const [showAnsCO, setShowAnsCO] = useState(false); // CO: réponses
  const [showCE, setShowCE] = useState(false);       // CE: questions
  const [showAnsCE, setShowAnsCE] = useState(false); // CE: réponses

  // Phonétique (tu peux garder/retirer le toggle comme tu veux)
  const [showPhon, setShowPhon] = useState(false);

  return (
    <div className="bg-[#fafafa]">
      <Navbar2 />
      <HomeBar />
      <Unitbar />

      <ManualSection
        number="5"
        title="La nourriture et moi"
        subtitle="Repas · Aliments et boissons (contexte Indonésie) · Manger/Boire · Partitifs · Phonétique"
      >
        {/* 1) VOCABULAIRE */}
        <ManualCallout label="Vocabulaire" tone="yellow" />
        <section className="mb-6 bg-[#ffecd1] p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">🍽️ Les repas et les aliments</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white rounded p-3">
              <h3 className="font-semibold mb-1">Les repas</h3>
              <ul className="list-disc list-inside text-sm">
                <li><b>le</b> petit-déjeuner</li>
                <li><b>le</b> déjeuner</li>
                <li><b>le</b> dîner</li>
              </ul>
              <p className="mt-2 text-sm italic">Ex. : « <b>Au petit-déjeuner</b>, je bois <b>un</b> thé. »</p>
            </div>
            <div className="bg-white rounded p-3">
              <h3 className="font-semibold mb-1">Les boissons</h3>
              <ul className="list-disc list-inside text-sm">
                <li><b>de l’</b>eau</li>
                <li><b>un</b> thé / <b>un</b> café</li>
                <li><b>un</b> jus (de mangue)</li>
                <li><b>du</b> lait</li>
              </ul>
              <p className="mt-2 text-sm italic">Ex. : « Je bois <b>de l’eau</b>. »</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mt-4">
            <div className="bg-white rounded p-3">
              <h3 className="font-semibold mb-1">Aliments (habitudes locales)</h3>
              <ul className="list-disc list-inside text-sm">
                <li><b>du</b> riz</li>
                <li><b>du</b> poulet</li>
                <li><b>du</b> poisson</li>
                <li><b>des</b> légumes</li>
                <li><b>du</b> tempeh</li>
                <li><b>du</b> tofu</li>
                <li><b>du</b> nasi goreng (riz sauté)</li>
                <li><b>du</b> sate (brochettes)</li>
              </ul>
            </div>
            <div className="bg-white rounded p-3">
              <h3 className="font-semibold mb-1">Clins d’œil France</h3>
              <ul className="list-disc list-inside text-sm">
                <li><b>un</b> croissant</li>
                <li><b>un</b> yaourt</li>
                <li><b>une</b> soupe</li>
              </ul>
              <p className="mt-2 text-xs italic">NB : On n’évoque pas « le pain » ici, mais le croissant est connu.</p>
            </div>
          </div>

          <p className="mt-3 text-sm">Phrases-modèles :</p>
          <ul className="list-disc list-inside text-sm">
            <li>« Je mange <b>du riz</b> avec <b>du poulet</b>. »</li>
            <li>« Au déjeuner, je bois <b>de l’eau</b>. »</li>
            <li>« Le matin, je prends <b>un croissant</b> et <b>un café</b>. »</li>
          </ul>
        </section>

        {/* 2) COMPRÉHENSION ORALE */}
        <ManualCallout label="Écoutez" tone="pink" />
        <section className="mb-6 bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">🎧 Compréhension orale</h2>
          <div className="bg-white rounded p-3">
            <p className="text-sm mb-1">Script (à enregistrer) :</p>
            <blockquote className="italic">
              « Le matin, je bois <b>un thé</b> et je mange <b>un croissant</b>. À midi, je mange <b>du riz</b> avec <b>du poulet</b> et je bois <b>de l’eau</b>. Le soir, je mange <b>du poisson</b> avec <b>des légumes</b>. »
            </blockquote>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              onClick={() => { setShowCO(v => !v); if (!showCO) setShowAnsCO(false); }}
              className="px-4 py-2 text-sm font-medium bg-[#9D4D5D] text-white rounded hover:bg-[#7c3b4a]"
            >
              {showCO ? 'Masquer les questions' : 'Voir les questions'}
            </button>

            {showCO && (
              <button
                onClick={() => setShowAnsCO(v => !v)}
                className="px-3 py-1.5 text-xs font-medium rounded bg-gray-200 text-gray-800 hover:bg-gray-300"
              >
                {showAnsCO ? 'Masquer les réponses' : 'Voir les réponses'}
              </button>
            )}
          </div>

          {showCO && (
            <ol className="list-decimal list-inside mt-3 space-y-1">
              <li>
                Que boit la personne le matin ?
                {showAnsCO && <span className="ml-2 text-xs text-gray-500">Un thé</span>}
              </li>
              <li>
                Que mange-t-elle à midi ?
                {showAnsCO && <span className="ml-2 text-xs text-gray-500">Du riz avec du poulet</span>}
              </li>
              <li>
                Que boit-elle à midi ?
                {showAnsCO && <span className="ml-2 text-xs text-gray-500">De l’eau</span>}
              </li>
              <li>
                Que mange-t-elle le soir ?
                {showAnsCO && <span className="ml-2 text-xs text-gray-500">Du poisson avec des légumes</span>}
              </li>
            </ol>
          )}
        </section>

        {/* 3) GRAMMAIRE — SANS TOGGLE */}
        <ManualCallout label="Grammaire" tone="grey" />
        <section className="mb-6 bg-[#ffcdcd] p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">⚙️ Verbes & articles partitifs</h2>

          <div className="space-y-4">
            <div className="bg-white rounded p-3">
              <h3 className="font-semibold mb-1">Présent : <i>manger</i> / <i>boire</i></h3>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <ul className="list-disc list-inside">
                  <li>je mange / je bois</li>
                  <li>tu manges / tu bois</li>
                  <li>il/elle mange / il/elle boit</li>
                </ul>
                <ul className="list-disc list-inside">
                  <li>nous mangeons / nous buvons</li>
                  <li>vous mangez / vous buvez</li>
                  <li>ils/elles mangent / ils/elles boivent</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded p-3 text-sm">
              <h3 className="font-semibold mb-1">Articles partitifs</h3>
              <ul className="list-disc list-inside">
                <li><b>du</b> + masculin singulier (du riz)</li>
                <li><b>de la</b> + féminin singulier (de la soupe)</li>
                <li><b>de l’</b> + voyelle ou h muet (de l’eau)</li>
                <li><b>des</b> + pluriel (des légumes)</li>
              </ul>
              <p className="mt-2 text-xs italic">
                Remarque : après la négation, on emploie souvent <b>de</b>/<b>d’</b> (« Je ne bois pas <b>de</b> café »).
              </p>
            </div>
          </div>
        </section>

        {/* 4) PHONÉTIQUE */}
        <ManualCallout label="Phonétique" tone="yellow" />
        <section className="mb-6 bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">🔊 Contrastes vocaliques & intonation</h2>
          <button
            onClick={() => setShowPhon(!showPhon)}
            className="mb-3 px-4 py-2 text-sm font-medium bg-[#7c6f3b] text-white rounded hover:bg-[#63592f]"
          >
            {showPhon ? 'Masquer' : 'Voir les repères'}
          </button>
          {showPhon && (
            <div className="bg-white rounded p-3 text-sm">
              <ul className="list-disc list-inside">
                <li><b>[u]</b> vs <b>[y]</b> : <i>du</i> riz [dy] / <i>du</i> jus [dy] → arrondir les lèvres pour [y].</li>
                <li>Intonation montante pour les questions : « Tu bois <i>du thé</i> ? » ↗️ / « Vous mangez <i>du riz</i> ? » ↗️</li>
              </ul>
            </div>
          )}
        </section>

        {/* 5) COMPRÉHENSION ÉCRITE */}
        <ManualCallout label="Lisez" tone="pink" />
        <section className="mb-6 bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">📖 Compréhension écrite</h2>
          <blockquote className="italic bg-white rounded p-3">
            « Je m’appelle <b>Dina</b>. Le matin, je bois <b>du thé</b>. À midi, j’adore <b>le nasi goreng</b> :
            je mange <b>du riz</b>, <b>des légumes</b> et <b>du poulet</b>. Je bois <b>de l’eau</b>. Le soir, je mange parfois <b>du poisson</b>. »
          </blockquote>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              onClick={() => { setShowCE(v => !v); if (!showCE) setShowAnsCE(false); }}
              className="px-4 py-2 text-sm font-medium bg-[#9D4D5D] text-white rounded hover:opacity-95"
            >
              {showCE ? 'Masquer les questions' : 'Voir les questions'}
            </button>

            {showCE && (
              <button
                onClick={() => setShowAnsCE(v => !v)}
                className="px-3 py-1.5 text-xs font-medium rounded bg-gray-200 text-gray-800 hover:bg-gray-300"
              >
                {showAnsCE ? 'Masquer les réponses' : 'Voir les réponses'}
              </button>
            )}
          </div>

          {showCE && (
            <ol className="list-decimal list-inside mt-3 space-y-1">
              <li>
                Que boit Dina le matin ?
                {showAnsCE && <span className="ml-2 text-xs text-gray-500">Du thé</span>}
              </li>
              <li>
                Quel plat préfère-t-elle à midi ?
                {showAnsCE && <span className="ml-2 text-xs text-gray-500">Le nasi goreng</span>}
              </li>
              <li>
                Que boit-elle avec son repas de midi ?
                {showAnsCE && <span className="ml-2 text-xs text-gray-500">De l’eau</span>}
              </li>
              <li>
                Que mange-t-elle parfois le soir ?
                {showAnsCE && <span className="ml-2 text-xs text-gray-500">Du poisson</span>}
              </li>
            </ol>
          )}
        </section>

        {/* 6) PRODUCTION */}
        <ManualCallout label="Production" tone="grey" />
        <section className="mb-6 bg-[#ffecd1] p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">✍️ Dire ce que je mange / bois</h2>
          <p className="text-sm">Complétez et lisez à voix haute :</p>
          <blockquote className="italic bg-white rounded p-3">
            « Le matin, je …. À midi, je …. Le soir, je …. Je bois …. »
          </blockquote>
          <p className="mt-2 text-sm">Variante : créez un <b>menu de votre journée</b> (3 lignes) avec des articles corrects.</p>
        </section>

        {/* 7) CULTURE */}
        <ManualCallout label="Culture" tone="pink" />
        <section className="mb-6 bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">🌍 Habitudes alimentaires</h2>
          <p className="text-sm">
            En Indonésie (Jombang), les repas sont souvent salés le matin (riz, poulet, tempeh). En France, le matin peut être plutôt sucré
            (boisson chaude, viennoiserie comme <b>un croissant</b>). Les deux cultures se rencontrent à l’école :
            on peut aimer <b>le nasi goreng</b> et <b>un croissant</b> !
          </p>
        </section>

        {/* 8) TÂCHE FINALE */}
        <ManualCallout label="Tâche finale" tone="pink" />
        <section className="bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">🎤 Interview « Aujourd’hui, je mange… »</h2>
          <p>
            En binôme : A pose des questions (« Tu manges quoi le matin / à midi / le soir ? Tu bois quoi ? »).
            B répond avec les <b>articles partitifs</b> et les verbes <b>manger / boire</b> au présent. Puis A présente B au groupe.
          </p>
        </section>
      </ManualSection>

      {/* Navigation entre les leçons */}
      <div className="mt-10 flex justify-center gap-6 border-t pt-6">
        <Link
          href="/french-lessons/unit-1/lesson-4"
          className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded bg-gray-200 text-gray-700 hover:bg-gray-300"
        >
          ← Leçon précédente
        </Link>
        <Link
          href="/french-lessons/unit-1/lesson-6"
          className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded bg-[#9D4D5D] text-white hover:opacity-95"
        >
          Leçon suivante →
        </Link>
      </div>
      <br/>
    </div>
  );
}
