// pages/french-lessons/unit-1/lesson-4.js
import '../../../app/globals.css';
import '../../../styles/homelayout.css';
import Navbar2 from '@/components/Navbar';
import HomeBar from '@/components/HomeBar';
import Unitbar from '@/components/Unitbar';
import ManualSection from '@/components/ManualSection';
import ManualCallout from '@/components/ManualCallout';
import { useState } from 'react';
import Link from 'next/link';

export default function Lesson4() {
  // Écoute (CO)
  const [showCO, setShowCO] = useState(false);
  const [showAnsCO, setShowAnsCO] = useState(false);

  // Lecture (CE)
  const [showCE, setShowCE] = useState(false);
  const [showAnsCE, setShowAnsCE] = useState(false);

  return (
    <div className="bg-[#fafafa]">
      <Navbar2 />
      <HomeBar />
      <Unitbar />

      <ManualSection
        number="4"
        title="Chez moi"
        subtitle="La maison · Le quartier · Prépositions de lieu · Culture du logement"
      >
        {/* VOCABULAIRE */}
        <ManualCallout label="Vocabulaire" tone="yellow" />
        <section className="mb-6 bg-[#ffecd1] p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">🏠 La maison et le quartier</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white rounded p-3">
              <ul className="list-disc list-inside text-sm">
                <li>une maison</li>
                <li>un salon</li>
                <li>une chambre</li>
                <li>la cuisine</li>
                <li>les toilettes</li>
                <li>la salle de bain</li>
              </ul>
            </div>
            <div className="bg-white rounded p-3">
              <ul className="list-disc list-inside text-sm">
                <li>une rue</li>
                <li>une avenue</li>
                <li>un boulevard</li>
                <li>un quartier</li>
                <li>un marché</li>
                <li>une mosquée</li>
              </ul>
            </div>
          </div>
          <p className="mt-2 text-sm italic">
            {/* Contexte : à Jombang, on parle surtout de <b>maisons familiales</b>, de <b>quartiers résidentiels</b>, de <b>marchés</b> et de <b>mosquées</b> à proximité. */}
          </p>
        </section>

        {/* COMPRÉHENSION ORALE */}
        <ManualCallout label="Écoutez" tone="pink" />
        <section className="mb-6 bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">🎧 Compréhension orale</h2>
          <blockquote className="italic bg-white rounded p-3">
            « J’habite dans une <b>maison</b> à Jombang. Dans ma maison, il y a <b>un salon</b>, <b>trois chambres</b> et <b>une cuisine</b>. Dans mon quartier, il y a <b>un marché</b> et <b>une mosquée</b>. Ma rue est calme. »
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
                Où habite la personne ?
                {showAnsCO && <span className="ml-2 text-xs text-gray-500">À Jombang</span>}
              </li>
              <li>
                Combien de chambres y a-t-il dans la maison ?
                {showAnsCO && <span className="ml-2 text-xs text-gray-500">Trois</span>}
              </li>
              <li>
                Quels lieux trouve-t-on dans le quartier ?
                {showAnsCO && <span className="ml-2 text-xs text-gray-500">Un marché et une mosquée</span>}
              </li>
              <li>
                Comment est la rue ?
                {showAnsCO && <span className="ml-2 text-xs text-gray-500">Calme</span>}
              </li>
            </ol>
          )}
        </section>

        {/* GRAMMAIRE (sans toggle) */}
        <ManualCallout label="Grammaire" tone="grey" />
        <section className="mb-6 bg-[#ffcdcd] p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">⚙️ Les prépositions de lieu</h2>
          <div className="bg-white rounded p-3 text-sm">
            <ul className="list-disc list-inside">
              <li>  J’habite <b>dans</b> une maison.</li>
              <li>  J’habite <b>à</b> Jombang.</li>
              <li>  Le marché est <b>près de</b> ma maison.</li>
              <li>  La mosquée est <b>en face de</b> l’école.</li>
              <li>  Mon école est <b>loin de</b> mon quartier.</li>
              <li>  Le parc est <b>à côté de</b> la mosquée.</li>
            </ul>
          </div>
        </section>

       {/* PHONÉTIQUE */}
<ManualCallout label="Phonétique" tone="yellow" />
<section className="mb-6 bg-gray-100 p-5 rounded-lg">
  <h2 className="text-xl font-semibold mb-3">🔊 Liaisons et élisions</h2>
  <p className="text-sm">
    En français, les mots se lient souvent entre eux à l’oral. On appelle cela une <b>liaison</b>.
    L’<b>élision</b> est quand on supprime une voyelle devant une autre voyelle.
  </p>

  <ul className="list-disc list-inside text-sm mt-3">
    <li>
      <b>Liaison :</b> 
      <ul className="list-disc list-inside ml-5">
        <li>un<b>‿</b>ami</li>
        <li>deux<b>‿</b>enfants </li>
        <li>mes<b>‿</b>amis </li>
      </ul>
    </li>
    <li className="mt-2">
      <b>Élision :</b>
      <ul className="list-disc list-inside ml-5">
        <li>je habite → <b>j’habite</b></li>
        <li>le école → <b>l’école</b></li>
        <li>de une maison → <b>d’une maison</b></li>
      </ul>
    </li>
  </ul>

  <p className="mt-3 text-xs italic">
    ➤ Ces phénomènes rendent le français plus fluide. 
    Exemple : « <b>J’habite dans une maison</b> » se prononce presque comme un seul mot.
  </p>
</section>


        {/* COMPRÉHENSION ÉCRITE */}
        <ManualCallout label="Lisez" tone="pink" />
        <section className="mb-6 bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">📖 Compréhension écrite</h2>
          <blockquote className="italic bg-white rounded p-3">
            « Mon quartier est animé. Il y a <b>des petites maisons</b>, <b>des commerces</b> et <b>un marché traditionnel</b>. Dans ma rue, il y a beaucoup d’enfants. »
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
                Comment est le quartier ?
                {showAnsCE && <span className="ml-2 text-xs text-gray-500">Animé</span>}
              </li>
              <li>
                Quels bâtiments trouve-t-on dans le quartier ?
                {showAnsCE && <span className="ml-2 text-xs text-gray-500">Des petites maisons, des commerces, un marché traditionnel</span>}
              </li>
              <li>
                Qui joue dans la rue ?
                {showAnsCE && <span className="ml-2 text-xs text-gray-500">Beaucoup d’enfants</span>}
              </li>
            </ol>
          )}
        </section>

        {/* PRODUCTION */}
        <ManualCallout label="Production" tone="grey" />
        <section className="mb-6 bg-[#ffecd1] p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">✍️ Production</h2>
          <p>Décrivez votre maison et votre quartier. Utilisez des phrases avec les prépositions :</p>
          <blockquote className="italic bg-white rounded p-3">
            « J’habite dans …. Dans ma maison, il y a …. Dans mon quartier, il y a …. Ma rue est …. »
          </blockquote>
        </section>

        {/* CULTURE */}
        <ManualCallout label="Culture" tone="pink" />
        <section className="mb-6 bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">🏡 Le logement en France et en Indonésie</h2>
          <p className="text-sm">
            En France, on trouve beaucoup d’<b>appartements</b> en ville et des <b>maisons individuelles</b> à la campagne.
            À Jombang, la majorité des familles habitent dans des <b>maisons avec cour</b> et fréquentent le <b>marché traditionnel</b> du quartier.
            
          </p>
        </section>

        {/* TÂCHE FINALE */}
        <ManualCallout label="Tâche finale" tone="pink" />
        <section className="bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">🎤 Présenter son chez-soi</h2>
          <p>
            En binôme : décrivez votre maison et votre quartier. Puis, présentez celui de votre camarade au groupe.
          </p>
        </section>
      </ManualSection>

      {/* Navigation entre les leçons */}
      <div className="mt-10 flex justify-center gap-6 border-t pt-6">
        <Link
          href="/french-lessons/unit-1/lesson-3"
          className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded bg-gray-200 text-gray-700 hover:bg-gray-300"
        >
          ← Leçon précédente
        </Link>
        <Link
          href="/french-lessons/unit-1/lesson-5"
          className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded bg-[#9D4D5D] text-white hover:opacity-95"
        >
          Leçon suivante →
        </Link>
      </div>
      <br/>
    </div>
  );
}
