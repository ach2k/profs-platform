// pages/french-lessons/unit-1/lesson-1.js
import '../../../app/globals.css';
import '../../../styles/homelayout.css';
import Navbar2 from '@/components/Navbar';
import HomeBar from '@/components/HomeBar';
import Unitbar from '@/components/Unitbar';
import Flag from '@/components/Flag';
import ManualSection from '@/components/ManualSection';
import ManualCallout from '@/components/ManualCallout';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// --- Composant pour le toggle des réponses (EN DEHORS du JSX principal) ---
function ToggleReponses() {
  const [show, setShow] = useState(false);

  return (
    <div className="mt-4">
      <div className="mt-3">
        <p className="font-medium">Vrai / Faux</p>
        <ol className="list-decimal list-inside space-y-1">
          <li>
            Nafi a 14 ans.
            {show && <span className="ml-2 text-xs text-gray-500">(Faux : 15)</span>}
          </li>
          <li>
            Bella est étudiante.
            {show && <span className="ml-2 text-xs text-gray-500">(Vrai)</span>}
          </li>
          <li>
            Nafi est chinoise.
            {show && <span className="ml-2 text-xs text-gray-500">(Faux : indonésienne)</span>}
          </li>
        </ol>
      </div>
      <br/>
      <button
        onClick={() => setShow(!show)}
        className="px-4 py-2 text-sm font-medium bg-[#9D4D5D] text-white rounded hover:bg-[#7c3b4a]"
      >
        {show ? "Masquer les réponses" : "Voir les réponses"}
      </button>
    </div>
  );
}

export default function Lesson1() {
  return (
    <div className="bg-[#fafafa]">
      <Navbar2 />
      <HomeBar />
      <Unitbar />

      {/* --- LOOK MANUEL (cadre rouge, titre centré, sous-titre) --- */}
      <ManualSection
        number="1"
        title="Moi"
        subtitle="Se présenter · Nationalités · Nombres jusqu’à 20 · Être/Avoir · Épeler"
      >
        {/* VOCABULAIRE */}
        <ManualCallout label="Observez" tone="yellow" />
        <section className="mb-6 bg-[#ffcdcd] p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">📘 Vocabulaire → Nationalités</h2>
          <p className="mb-4 text-sm">Associez le drapeau à la nationalité (masculin / féminin).</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Ligne 1 */}
            <Flag file="indonesie.png" country="Je suis indonésien / indonésienne" alt="drapeau Indonésie" />
            <Flag file="chine.png"     country="Je suis chinois / chinoise"       alt="drapeau Chine" />
            <Flag file="france.png"    country="Je suis français / française"     alt="drapeau France" />
            {/* Ligne 2 */}
            <Flag file="maroc.png"     country="Je suis marocain / marocaine"     alt="drapeau Maroc" />
            <Flag file="egypte.png"    country="Je suis égyptien / égyptienne"    alt="drapeau Égypte" />
            <Flag file="malaisie.png"  country="Je suis malaisien / malaisienne"  alt="drapeau Malaisie" />
            {/* Ligne 3 */}
            <Flag file="singapoure.png"  country="Je suis singapourien / singapourienne" alt="drapeau Singapour" />
            <Flag file="labelgique2.png" country="Je suis belge"            alt="drapeau Belgique" />
            <Flag file="lasuisse.png"    country="Je suis suisse"           alt="drapeau Suisse" />
          </div>
        </section>

        {/* COMPRÉHENSION ORALE */}
        <ManualCallout label="Écoutez" tone="pink" />
        <section className="mb-6 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">🎧</span>
            <h2 className="text-lg font-semibold">Compréhension orale</h2>
          </div>
          <p className="mb-3 text-xs text-gray-500">Script (à enregistrer) :</p>

          <blockquote className="relative rounded-lg border border-gray-200 bg-white p-4 pl-5 text-sm leading-6">
            <span className="absolute left-0 top-0 h-full w-1 rounded-l-lg bg-pink-200" />
            « Bonjour ! Je m’appelle <b>Nafi</b>. J’ai <b>15</b> ans. Je suis <b>indonésienne</b> et
            <b> étudiante</b>. Et toi ? — Moi, c’est <b>Bella</b>. J’ai <b>16</b> ans. Je suis
            <b> chinoise</b> et étudiante aussi. »
          </blockquote>

          {/* Toggle des réponses */}
          <ToggleReponses />
        </section>

        {/* GRAMMAIRE */}
        <ManualCallout label="Grammaire" tone="grey" />
        <section className="mb-6 bg-[#ffcdcd] p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">⚙️ Être & Avoir (présent)</h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white rounded p-3">
              <h3 className="font-semibold mb-1">Être</h3>
              <ul className="grid grid-cols-2 gap-y-1">
                <li>je <b>suis</b></li><li>nous <b>sommes</b></li>
                <li>tu <b>es</b></li><li>vous <b>êtes</b></li>
                <li>il/elle <b>est</b></li><li>ils/elles <b>sont</b></li>
              </ul>
              <p className="mt-2 text-sm">Ex. : <b>Je suis</b> étudiant(e). / <b>Il est</b> suisse.</p>
            </div>

            <div className="bg-white rounded p-3">
              <h3 className="font-semibold mb-1">Avoir</h3>
              <ul className="grid grid-cols-2 gap-y-1">
                <li>j’ <b>ai</b></li><li>nous <b>avons</b></li>
                <li>tu <b>as</b></li><li>vous <b>avez</b></li>
                <li>il/elle <b>a</b></li><li>ils/elles <b>ont</b></li>
              </ul>
              <p className="mt-2 text-sm">Ex. : <b>J’ai</b> 20 ans. / <b>Elle a</b> 18 ans.</p>
            </div>
          </div>

          <div className="mt-4">
            <p className="font-medium">Mini-exercice</p>
            <ol className="list-decimal list-inside">
              <li>Je ___ Zulfikar. (suis)</li>
              <li>Tu ___ 19 ans. (as)</li>
              <li>Elle ___ étudiante. (est)</li>
              <li>Je ___ indonésien. (suis)</li>
            </ol>
          </div>
        </section>

        {/* PHONÉTIQUE */}
        <ManualCallout label="Phonétique" tone="yellow" />
        <section className="mb-6 bg-gray-100 p-5 rounded-lg">
          <div className="flex items-center gap-3 mb-3">
            <h2 className="text-xl font-semibold">🔤 Épeler le prénom</h2>
            {/* Illustration phonétique */}
            <Image
              src="/chatbulk.png" // <-- mets ton image ici
              alt="Illustration phonétique"
              width={60}
              height={60}
              className="rounded-md"
            />
          </div>

          <ul className="list-disc list-inside">
            <li>« Comment ça s’écrit ? — N-A-F-I. »</li>
            <li>« Ça s’écrit B-E-L-L-A. »</li>
          </ul>
          <p className="mt-3 text-sm">
            Points d’attention : <b>é</b> (é-accent aigu), <b>è</b> (è-accent grave),
            <b> u</b> (très différent de « ou »), <b>g/j</b>, <b>c/s</b>.
          </p>
        </section>

        {/* COMPRÉHENSION ÉCRITE */}
        <ManualCallout label="Lisez" tone="pink" />
        <section className="mb-6 bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">📖 Compréhension écrite</h2>
          <blockquote className="italic bg-white rounded p-3">
            « Bonjour ! Je m’appelle <b>Amir</b>. J’ai <b>18</b> ans. Je suis <b>égyptien</b> et
            <b> étudiant</b> en informatique. »
          </blockquote>
          <ol className="list-decimal list-inside mt-3">
            <li>Quel âge a Amir ?</li>
            <li>Quelle est sa nationalité ?</li>
            <li>Quel est son statut ?</li>
          </ol>
        </section>

        {/* PRODUCTION */}
        <ManualCallout label="Répondez" tone="grey" />
        <section className="mb-6 bg-[#ffcdcd] p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">✍️ Production guidée</h2>
          <p>Modèle à compléter :</p>
          <blockquote className="italic bg-white rounded p-3">
            « Bonjour ! Je m’appelle _______. J’ai ______ ans.
            Je suis _______ (nationalité) et étudiant(e). »
          </blockquote>
          <p className="mt-2 text-sm">Variante : crée une carte d’identité simple (nom, âge, nationalité).</p>
        </section>

        {/* TÂCHE FINALE */}
        <ManualCallout label="Tâche finale" tone="pink" />
        <section className="bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">🎤 Oral</h2>
          <p>
            En binôme : A interviewe B (nom, âge, nationalité, statut). Puis B présente A au groupe.
            Critères : prononciation claire des nombres, accord de la nationalité, bon usage de
            <b> être/avoir</b>.
          </p>
        </section>
      </ManualSection>

      {/* Navigation entre les leçons */}
      <div className="mt-10 flex justify-center gap-6 border-t pt-6">
        {/* Bouton retour (désactivé car c’est la première leçon) */}
        <span className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded bg-gray-100 text-gray-400 cursor-not-allowed">
          ← Leçon précédente
        </span>

        {/* Bouton prochaine leçon */}
        <Link
          href="/french-lessons/unit-1/lesson-2"
          className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded bg-[#9D4D5D] text-white hover:opacity-95"
        >
          Leçon suivante →
        </Link>
      </div><br/>
    </div>
  );
}
