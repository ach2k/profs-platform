// pages/french-lessons/unit-1/lesson-3.js
import '../../../app/globals.css';
import '../../../styles/homelayout.css';
import Navbar2 from '@/components/Navbar';
import HomeBar from '@/components/HomeBar';
import Unitbar from '@/components/Unitbar';
import ManualSection from '@/components/ManualSection';
import ManualCallout from '@/components/ManualCallout';
import { useState } from 'react';
import Link from 'next/link';
export default function Lesson3() {
  const [showCO, setShowCO] = useState(false);
  const [showAnsCO, setShowAnsCO] = useState(false);
  const [showGram, setShowGram] = useState(false);
  const [showCulture, setShowCulture] = useState(true);

  const [showCE, setShowCE] = useState(false);
  const [showAnsCE, setShowAnsCE] = useState(false);

  return (
    <div className="bg-[#fafafa]">
      <Navbar2 />
      <HomeBar />
      <Unitbar />

      <ManualSection
        number="3"
        title="Ma famille et moi"
        subtitle="Vocabulaire de la famille · Description physique · Possessifs · Intonation interrogative"
      >
        {/* VOCABULAIRE */}
        <ManualCallout label="Vocabulaire" tone="yellow" />
        <section className="mb-6 bg-[#ffecd1] p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">👨‍👩‍👧‍👦 La famille</h2>
          <ul className="list-disc list-inside text-sm">
            <li>une femme – un mari</li>
            <li>des enfants : une fille – un fils</li>
            <li>un frère – une sœur</li>
            <li>un oncle – une tante</li>
            <li>un grand-père – une grand-mère</li>
            <li>un cousin – une cousine</li>
          </ul>
          <p className="mt-2 text-sm italic">⚠️ En français, les articles sont obligatoires : on dit <b>une sœur</b> et pas seulement « sœur ».</p>
        </section>

        <section className="mb-6 bg-[#d1ecff] p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">🙂 Décrire physiquement</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white rounded p-3">
              <ul className="list-disc list-inside text-sm">
                <li>un homme – une femme</li>
                <li>grand – petit</li>
                <li>jeune – âgé(e)</li>
              </ul>
            </div>
            <div className="bg-white rounded p-3">
              <ul className="list-disc list-inside text-sm">
                <li>avoir la peau claire</li>
                <li>avoir la peau mate</li>
                <li>avoir la peau foncée</li>
              </ul>
            </div>
          </div>
          <p className="mt-2 text-sm italic">Exemple : « Mon frère est grand et brun. »</p>
        </section>

        {/* COMPRÉHENSION ORALE */}
        <ManualCallout label="Écoutez" tone="pink" />
        <section className="mb-6 bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">🎧 Compréhension orale</h2>
          <blockquote className="italic bg-white rounded p-3">
            « Bonjour ! J’ai une sœur et un frère. Ma sœur s’appelle <b>Leila</b>, elle est <b>petite </b>et elle <b>a la peau mate</b>.
            Mon frère s’appelle <b>Karim</b>, il est <b>grand </b>et il <b>a la peau foncée</b>. »
          </blockquote>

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
                Comment s’appelle la sœur ?
                {showAnsCO && <span className="ml-2 text-xs text-gray-500">Leila</span>}
              </li>
              <li>
                Comment est-elle physiquement ?
                {showAnsCO && <span className="ml-2 text-xs text-gray-500">petite et blonde</span>}
              </li>
              <li>
                Comment s’appelle le frère ?
                {showAnsCO && <span className="ml-2 text-xs text-gray-500">Karim</span>}
              </li>
              <li>
                Comment est-il physiquement ?
                {showAnsCO && <span className="ml-2 text-xs text-gray-500">grand et brun</span>}
              </li>
            </ol>
          )}
        </section>

     {/* GRAMMAIRE */}
<ManualCallout label="Grammaire" tone="grey" />
<section className="mb-6 bg-[#ffcdcd] p-5 rounded-lg">
  <h2 className="text-xl font-semibold mb-3">⚙️ Les possessifs</h2>

  <div className="bg-white rounded p-4 text-sm">
    <p className="mb-3">
      Les adjectifs possessifs s’accordent avec le <b>nom</b> qui suit (frère, sœur…), pas avec la personne qui possède.
    </p>

    {/* Singulier masculin */}
    <p className="font-semibold mb-1">👦 Masculin singulier :</p>
    <ul className="grid grid-cols-3 gap-y-1 mb-3">
      <li><b>mon</b> frère</li>
      <li><b>ton</b> frère</li>
      <li><b>son</b> frère</li>
      <li><b>mon</b> père</li>
      <li><b>ton</b> oncle</li>
      <li><b>son</b> cousin</li>
    </ul>

    {/* Singulier féminin */}
    <p className="font-semibold mb-1">👩 Féminin singulier :</p>
    <ul className="grid grid-cols-3 gap-y-1 mb-3">
      <li><b>ma</b> sœur</li>
      <li><b>ta</b> sœur</li>
      <li><b>sa</b> sœur</li>
      <li><b>ma</b> tante</li>
      <li><b>ta</b> cousine</li>
      <li><b>sa</b> grand-mère</li>
    </ul>

    {/* Cas particulier voyelle/h muet */}
    <p className="font-semibold mb-1">⚠️ Devant une voyelle ou un h muet :</p>
    <ul className="grid grid-cols-3 gap-y-1 mb-3">
      <li><b>mon</b> amie</li>
      <li><b>ton</b> école</li>
      <li><b>son</b> histoire</li>
    </ul>
    <p className="text-xs italic mb-3">
      → On utilise <b>mon / ton / son</b> (et non <b>ma / ta / sa</b>) pour faciliter la prononciation.
    </p>

    {/* Pluriel */}
    <p className="font-semibold mb-1">👨‍👩‍👧 Pluriel :</p>
    <ul className="grid grid-cols-3 gap-y-1">
      <li><b>mes</b> parents</li>
      <li><b>tes</b> parents</li>
      <li><b>ses</b> parents</li>
      <li><b>mes</b> frères</li>
      <li><b>tes</b> sœurs</li>
      <li><b>ses</b> cousins</li>
    </ul>
  </div>

  <p className="mt-3 text-xs italic">
    Exemple : « Voici <b>ma</b> sœur. Voici <b>ton</b> frère. Voici <b>ses</b> cousins. »
  </p>
</section>



        {/* PHONÉTIQUE */}
        <ManualCallout label="Phonétique" tone="yellow" />
        <section className="mb-6 bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">🔊 Intonation montante</h2>
          <p className="text-sm">En français oral, pour poser une question simple, l’intonation monte à la fin :</p>
          <ul className="list-disc list-inside text-sm mt-2">
            <li>Tu as <i>une sœur</i> ? ↗️</li>
            <li>Il est <i>grand</i> ? ↗️</li>
          </ul>
          <p className="mt-2 text-xs italic">Comparez avec l’indonésien : l’intonation joue un rôle beaucoup plus marqué en français.</p>
        </section>

        {/* COMPRÉHENSION ÉCRITE */}
        <ManualCallout label="Lisez" tone="pink" />
        <section className="mb-6 bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">📖 Compréhension écrite</h2>
          <blockquote className="italic bg-white rounded p-3">
            « Bonjour ! Je m’appelle <b>Sarah</b>. J’ai <b>deux frères</b> et <b>une sœur</b>.
            Ma sœur est <b>jeune</b> et <b>elle a la peau mate</b>. »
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
                Combien de frères Sarah a-t-elle ?
                {showAnsCE && <span className="ml-2 text-xs text-gray-500">Deux</span>}
              </li>
              <li>
                Combien de sœurs ?
                {showAnsCE && <span className="ml-2 text-xs text-gray-500">Une</span>}
              </li>
              <li>
                Comment est sa sœur physiquement ?
                {showAnsCE && <span className="ml-2 text-xs text-gray-500">jeune et rousse</span>}
              </li>
            </ol>
          )}
        </section>

        {/* PRODUCTION */}
        <ManualCallout label="Production" tone="grey" />
        <section className="mb-6 bg-[#ffecd1] p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">✍️ Production</h2>
          <p>Présentez votre famille avec des phrases simples :</p>
          <blockquote className="italic bg-white rounded p-3">
            « J’ai … (un frère / une sœur / deux frères …). Mon frère s’appelle …, il est …. Ma sœur s’appelle …, elle est …. »
          </blockquote>
          <p className="mt-2 text-sm">Option : ajoutez une description physique pour chaque membre.</p>
        </section>

        {/* CULTURE */}
        <ManualCallout label="Culture" tone="pink" />
        <section className="mb-6 bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">👵👴 La famille en français</h2>
          {/* <button
            onClick={() => setShowCulture(!showCulture)}
            className="mb-3 px-4 py-2 text-sm font-medium bg-[#2f855a] text-white rounded hover:bg-[#276749]"
          >
            {showCulture ? 'Masquer' : 'Voir'}
          </button> */}

          {showCulture && (
            <div className="bg-white rounded p-3 text-sm">
              <p>Les enfants utilisent souvent des mots affectueux :</p>
              <ul className="list-disc list-inside">
                <li><b>papi</b> (grand-père)</li>
                <li><b>mamie</b> (grand-mère)</li>
                <li><b>maman</b> (mère)</li>
                <li><b>papa</b> (père)</li>
              </ul>
            </div>
          )}
        </section>

        {/* TÂCHE FINALE */}
        <ManualCallout label="Tâche finale" tone="pink" />
        <section className="bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">🎤 Présenter sa famille</h2>
          <p>
            En binôme : A présente sa famille à B, puis inversez. Utilisez les possessifs, les articles,
            et ajoutez une description physique. Puis partagez avec le groupe.
          </p>
        </section>
      </ManualSection>
      {/* Navigation entre les leçons */}
      <div className="mt-10 flex justify-center gap-6 border-t pt-6">
        {/* Bouton retour */}
        <Link
          href="/french-lessons/unit-1/lesson-2"
          className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded bg-gray-200 text-gray-700 hover:bg-gray-300"
        >
          ← Leçon précédente
        </Link>

        {/* Bouton prochaine leçon */}
        <Link
          href="/french-lessons/unit-1/lesson-4"
          className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded bg-[#9D4D5D] text-white hover:opacity-95"
        >
          Leçon suivante →
        </Link>
      </div><br/>
    </div>
  );
}
