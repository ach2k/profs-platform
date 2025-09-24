import '../../../app/globals.css';
import '../../../styles/homelayout.css';
import Navbar2 from '@/components/Navbar';
import HomeBar from '@/components/HomeBar';
import Unitbar from '@/components/Unitbar';
import ManualSection from '@/components/ManualSection';
import ManualCallout from '@/components/ManualCallout';
import Flag from '@/components/Flag';
import { useState } from 'react';
import Link from 'next/link';

export default function Lesson2() {
  const [showCO1, setShowCO1] = useState(false);
  const [showCO2, setShowCO2] = useState(false);
  const [showGE, setShowGE] = useState(false);
const [showAnsCO1, setShowAnsCO1] = useState(false);
const [showAnsCO2, setShowAnsCO2] = useState(false);
const [showCE, setShowCE] = useState(false);
const [showAnsCE, setShowAnsCE] = useState(false);


  return (
    <div className="bg-[#fafafa]">
      <Navbar2 />
      <HomeBar />
      <Unitbar />

      <ManualSection
        number="2"
        title="Toi et Moi — Salutations"
        subtitle="Saluer · Prendre congé · Dire sa ville · Revoir la présentation (nom · nationalité · âge) · Tu / Vous"
      >
        {/* VOCABULAIRE */}
        <ManualCallout label="Vocabulaire" tone="yellow" />
        <section className="mb-6 bg-[#ffecd1] p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">📘 Vocabulaire en contexte</h2>
          <p className="mb-4 text-sm italic">
            En français, on commence souvent par <b>saluer</b>, puis on se présente, et on termine par une
            <b> formule de congé</b>. On révise aussi : nom, nationalité, âge — et on ajoute <b>la ville</b>.
          </p>

          <div className="space-y-4">
            <div className="bg-white rounded p-3">
              <p><b>A</b> : Bonjour ! / Salut !</p>
              <p><b>B</b> : Bonjour !</p>
              <p><b>A</b> : Comment tu t'appelles ?</p>
              <p><b>B</b> : Je m’appelle <b>Rina</b>. Et toi ?</p>
              <p><b>A</b> : Moi, c’est <b>Ardi</b>.</p>
              <p className="mt-2 text-sm text-gray-600">Formules utiles : <b>Bonjour</b> (matin/journée), <b>Bonsoir</b> (soir), <b>Salut</b> (informel).</p>
            </div>

            <div className="bg-white rounded p-3">
              <p><b>A</b> : Tu es de quelle nationalité ?</p>
              <p><b>B</b> : Je suis <b>Indonésienne</b>. Et toi ?</p>
              <p><b>A</b> : Je suis <b>Malaisien</b>.</p>
            </div>

            <div className="bg-white rounded p-3">
              <p><b>A</b> : Tu as quel âge ?</p>
              <p><b>B</b> : J’ai <b>19 ans</b>. Et toi ?</p>
              <p><b>A</b> : J’ai <b>20 ans</b>.</p>
            </div>

            <div className="bg-white rounded p-3">
              <p><b>A</b> : Tu habites où ?</p>
              <p><b>B</b> : J’habite <b>à Bandung</b>. Et toi ?</p>
              <p><b>A</b> : Je viens <b>de Surabaya</b>, mais j’habite <b>à Jakarta</b>.</p>
              <p className="mt-2 text-sm text-gray-600"><b>à</b> + ville : à Jakarta, à Tokyo · <b>de</b> + ville : je viens de Bandung.</p>
            </div>

            <div className="bg-white rounded p-3">
              <p><b>A</b> : Ton prénom, ça s’écrit comment ?</p>
              <p><b>B</b> : <b>R-I-N-A</b>. Et <i>Ardi</i> ?</p>
              <p><b>A</b> : <b>A-R-D-I</b>.</p>
            </div>

            <div className="bg-white rounded p-3">
              <p><b>A</b> : Merci ! <b>Au revoir</b> ! / <b>À bientôt</b> ! / <b>Bonne journée</b> !</p>
              <p><b>B</b> : <b>Au revoir</b> ! / <b>Bonne soirée</b> !</p>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-sm mb-2">Nationalités (rappel) :</p>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
              <Flag file="indonesie.png" country="un Indonésien / une Indonésienne" alt="drapeau Indonésie" />
              <Flag file="malaisie.png" country="un Malaisien / une Malaisienne" alt="drapeau Malaisie" />
              <Flag file="japon.png" country="un Japonais / une Japonaise" alt="drapeau Japon" />
              <Flag file="canada2.png" country="un Canadien / une Canadienne" alt="drapeau Canada" />
            </div>
          </div>

          <div className="mt-4">
            <p className="text-sm mb-2">Villes fréquentes (exemples) :</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              <div className="bg-white rounded p-3">Jakarta · Bandung · Surabaya</div>
              <div className="bg-white rounded p-3">Kuala Lumpur · Penang · Johor Bahru</div>
              <div className="bg-white rounded p-3">Tokyo · Osaka · Kyoto</div>
            </div>
          </div>
        </section>

        
        {/* COMPRÉHENSION ORALE */}
<ManualCallout label="Écoutez" tone="pink" />
<section className="mb-6 bg-gray-100 p-5 rounded-lg">
  <h2 className="text-xl font-semibold mb-2">🎧 Compréhension orale</h2>

  {/* SCRIPT 1 */}
  <div className="bg-white rounded p-3 mb-3">
    <p className="text-sm mb-1">Script 1 (à enregistrer) :</p>
    <blockquote className="italic">
      « <b>Bonjour</b> ! Comment vous appelez-vous ? — Je m’appelle <b>Pak Budi</b>.
      Vous êtes de quelle nationalité ? — Je suis <b>Indonésien</b>. Vous habitez où ? — <b>À Jakarta</b>.
      Vous avez quel âge ? — J’ai <b>45 ans</b>. <b>Au revoir, bonne journée !</b> — <b>Au revoir !</b> »
    </blockquote>
  </div>

  <div className="flex flex-wrap items-center gap-2">
    <button
      onClick={() => { setShowCO1(!showCO1); if (!showCO1) setShowAnsCO1(false); }}
      className="px-4 py-2 text-sm font-medium bg-[#9D4D5D] text-white rounded hover:bg-[#7c3b4a]"
    >
      {showCO1 ? 'Masquer les questions (Script 1)' : 'Voir les questions (Script 1)'}
    </button>

    {/* Ce bouton n’apparaît que si les questions sont visibles */}
    {showCO1 && (
      <button
        onClick={() => setShowAnsCO1(v => !v)}
        className="px-3 py-1.5 text-xs font-medium rounded bg-gray-200 text-gray-800 hover:bg-gray-300"
      >
        {showAnsCO1 ? 'Masquer les réponses' : 'Voir les réponses'}
      </button>
    )}
  </div>

  {showCO1 && (
    <div className="mt-3">
      <ol className="list-decimal list-inside space-y-1">
        <li>
          Quelle formule de salutation utilise-t-on au début ?
          {showAnsCO1 && <span className="ml-2 text-xs text-gray-500">(« Bonjour »)</span>}
        </li>
        <li>
          Comment s’appelle l’homme ?
          {showAnsCO1 && <span className="ml-2 text-xs text-gray-500">(Pak Budi)</span>}
        </li>
        <li>
          De quelle nationalité est-il ?
          {showAnsCO1 && <span className="ml-2 text-xs text-gray-500">(Indonésien)</span>}
        </li>
        <li>
          Où habite-t-il ?
          {showAnsCO1 && <span className="ml-2 text-xs text-gray-500">(À Jakarta)</span>}
        </li>
        <li>
          Quel âge a-t-il ?
          {showAnsCO1 && <span className="ml-2 text-xs text-gray-500">(45 ans)</span>}
        </li>
        <li>
          Quelles formules de congé sont utilisées ?
          {showAnsCO1 && <span className="ml-2 text-xs text-gray-500">(« Au revoir », « Bonne journée »)</span>}
        </li>
      </ol>
    </div>
  )}

  {/* SCRIPT 2 */}
  <div className="bg-white rounded p-3 mt-6 mb-3">
    <p className="text-sm mb-1">Script 2 (à enregistrer) :</p>
    <blockquote className="italic">
      « <b>Bonsoir</b> ! Tu t’appelles comment ? — <b>Nadia</b>. Tu es de quelle nationalité ? — Je suis <b>Malaisienne</b>.
      Tu habites où ? — <b>À Penang</b>. Tu as quel âge ? — J’ai <b>20 ans</b>. Et toi ? — Moi, c’est <b>Fajar</b>,
      j’habite <b>à Bandung</b>, j’ai <b>19 ans</b>. <b>À bientôt !</b> »
    </blockquote>
  </div>

  <div className="flex flex-wrap items-center gap-2">
    <button
      onClick={() => { setShowCO2(!showCO2); if (!showCO2) setShowAnsCO2(false); }}
      className="px-4 py-2 text-sm font-medium bg-[#9D4D5D] text-white rounded hover:bg-[#7c3b4a]"
    >
      {showCO2 ? 'Masquer les questions (Script 2)' : 'Voir les questions (Script 2)'}
    </button>

    {showCO2 && (
      <button
        onClick={() => setShowAnsCO2(v => !v)}
        className="px-3 py-1.5 text-xs font-medium rounded bg-gray-200 text-gray-800 hover:bg-gray-300"
      >
        {showAnsCO2 ? 'Masquer les réponses' : 'Voir les réponses'}
      </button>
    )}
  </div>

  {showCO2 && (
    <div className="mt-3">
      <ol className="list-decimal list-inside space-y-1">
        <li>
          Quelle formule de salutation est utilisée ?
          {showAnsCO2 && <span className="ml-2 text-xs text-gray-500">(« Bonsoir »)</span>}
        </li>
        <li>
          Comment s’appelle la jeune femme ?
          {showAnsCO2 && <span className="ml-2 text-xs text-gray-500">(Nadia)</span>}
        </li>
        <li>
          Quelle est sa nationalité ?
          {showAnsCO2 && <span className="ml-2 text-xs text-gray-500">(Malaisienne)</span>}
        </li>
        <li>
          Où habite-t-elle ?
          {showAnsCO2 && <span className="ml-2 text-xs text-gray-500">(À Penang)</span>}
        </li>
        <li>
          Quel âge a Fajar ? Où habite-t-il ?
          {showAnsCO2 && <span className="ml-2 text-xs text-gray-500">(19 ans, à Bandung)</span>}
        </li>
        <li>
          Quelle formule pour dire au revoir ?
          {showAnsCO2 && <span className="ml-2 text-xs text-gray-500">(« À bientôt »)</span>}
        </li>
      </ol>
    </div>
  )}
</section>


        {/* GRAMMAIRE */}
        <ManualCallout label="Grammaire" tone="grey" />
        <section className="mb-6 bg-[#ffcdcd] p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">⚙️ Saluer, demander la ville & Tu / Vous</h2>
          <button
            onClick={() => setShowGE(!showGE)}
            className="px-4 py-2 text-sm font-medium bg-[#4d629d] text-white rounded hover:bg-[#3e4e7b] mb-3"
          >
            {showGE ? 'Masquer les structures' : 'Voir les structures'}
          </button>

          {showGE && (
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white rounded p-3">
                <h3 className="font-semibold mb-1">Formes usuelles (tutoiement)</h3>
                <ul className="grid gap-y-1 text-sm">
                  <li><b>Salut / Bonjour / Bonsoir !</b></li>
                  <li><b>Tu t’appelles comment ?</b> — Je m’appelle …</li>
                  <li><b>Tu es de quelle nationalité ?</b> — Je suis …</li>
                  <li><b>Tu as quel âge ?</b> — J’ai … ans.</li>
                  <li><b>Tu habites où ?</b> — J’habite <b>à</b> … / Je viens <b>de</b> …</li>
                  <li><b>À bientôt / Au revoir / Bonne journée / Bonne soirée</b></li>
                </ul>
              </div>
              <div className="bg-white rounded p-3">
                <h3 className="font-semibold mb-1">Politesse (vouvoiement)</h3>
                <ul className="grid gap-y-1 text-sm">
                  <li><b>Bonjour / Bonsoir.</b></li>
                  <li><b>Comment vous appelez-vous ?</b> — Je m’appelle …</li>
                  <li><b>Vous êtes de quelle nationalité ?</b> — Je suis …</li>
                  <li><b>Vous avez quel âge ?</b> — J’ai … ans.</li>
                  <li><b>Vous habitez où ?</b> — J’habite <b>à</b> … / Je viens <b>de</b> …</li>
                  <li><b>Au revoir / Bonne journée / Bonne soirée.</b></li>
                </ul>
              </div>
            </div>
          )}
          <p className="text-xs text-gray-700 mt-3">
            Rappel : <b>à</b> + ville (à Jakarta, à Kyoto). <b>de</b> + ville (je viens de Bandung).
            On commence par <b>saluer</b> et on termine par une <b>formule de congé</b>.
          </p>
        </section>

        {/* PHONÉTIQUE */}
        <ManualCallout label="Phonétique" tone="yellow" />
        <section className="mb-6 bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">🔤 Bien prononcer les salutations & épeler</h2>
          <ul className="list-disc list-inside text-sm">
            <li><b>Bonjour</b> : attention au son <i>j</i> [ʒ] dans <i>-jour</i>.</li>
            <li><b>Au revoir</b> : bien marquer <i>au</i> [o] et <i>voir</i> [vwaʁ].</li>
            <li>Épeler : voyelles à distinguer <b>u</b>, <b>é</b>, <b>è</b> ; consonnes proches <b>g/j</b>, <b>c/s</b>, <b>v/f</b>.</li>
          </ul>
        </section>

        {/* COMPRÉHENSION ÉCRITE */}
<ManualCallout label="Lisez" tone="pink" />
<section className="mb-6 bg-gray-100 p-5 rounded-lg">
  <h2 className="text-xl font-semibold mb-3">📖 Compréhension écrite</h2>

  <div className="bg-white rounded p-3">
    <p className="text-sm mb-1">Texte :</p>
    <blockquote className="italic">
      « <b>Bonjour</b>. Je m’appelle <b>Yuki</b>. Je suis <b>Japonaise</b>. J’habite <b>à Osaka</b>. 
      J’ai <b>21 ans</b>. <b>Au revoir</b>. »
    </blockquote>
  </div>

  <div className="flex flex-wrap items-center gap-2 mt-3">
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
    <div className="mt-3">
      <ol className="list-decimal list-inside space-y-1">
        <li>
          Quelle formule de salutation est utilisée ?
          {showAnsCE && <span className="ml-2 text-xs text-gray-500">(« Bonjour »)</span>}
        </li>
        <li>
          Comment s’appelle la personne ?
          {showAnsCE && <span className="ml-2 text-xs text-gray-500">(Yuki)</span>}
        </li>
        <li>
          De quelle nationalité est-elle ?
          {showAnsCE && <span className="ml-2 text-xs text-gray-500">(Japonaise)</span>}
        </li>
        <li>
          Où habite-t-elle ?
          {showAnsCE && <span className="ml-2 text-xs text-gray-500">(À Osaka)</span>}
        </li>
        <li>
          Quel âge a-t-elle ?
          {showAnsCE && <span className="ml-2 text-xs text-gray-500">(21 ans)</span>}
        </li>
        <li>
          Quelle formule de congé est utilisée ?
          {showAnsCE && <span className="ml-2 text-xs text-gray-500">(« Au revoir »)</span>}
        </li>
      </ol>
    </div>
  )}
</section>


        {/* PRODUCTION */}
        <ManualCallout label="Production" tone="grey" />
        <section className="mb-6 bg-[#ffcdcd] p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">✍️ Dialogue en binôme</h2>
          <p>Travaillez en binôme. Commencez par <b>saluer</b>, faites une <b>présentation complète</b> (nom, nationalité, âge, <b>ville</b>, orthographe du prénom), et terminez par une <b>formule de congé</b>. Inversez ensuite les rôles.</p>
          <ol className="list-decimal list-inside text-sm mt-2">
            <li>Bonjour / Salut !</li>
            <li>Tu t’appelles comment ? / Comment vous appelez-vous ?</li>
            <li>Tu es de quelle nationalité ? / Vous êtes de quelle nationalité ?</li>
            <li>Tu as quel âge ? / Vous avez quel âge ?</li>
            <li>Tu habites où ? / Vous habitez où ? — J’habite <b>à</b> … / Je viens <b>de</b> …</li>
            <li>Ton prénom, ça s’écrit comment ? / Votre prénom, ça s’écrit comment ?</li>
            <li>Au revoir / À bientôt / Bonne journée / Bonne soirée.</li>
          </ol>
        </section>

        {/* TÂCHE FINALE */}
        <ManualCallout label="Tâche finale" tone="pink" />
        <section className="bg-gray-100 p-5 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">🎤 Mini-enquête « Salutations & Présentation »</h2>
          <p>
            Interrogez 3 camarades : <b>salutation</b> d’ouverture, prénom (avec orthographe), nationalité, âge, <b>ville</b>.
            Présentez-les ensuite au groupe en commençant par une <b>salutation</b> et en terminant par une <b>formule de congé</b>.
          </p>
        </section>
      </ManualSection>

      {/* Navigation entre les leçons */}
      <div className="mt-10 flex justify-center gap-6 border-t pt-6">
        {/* Bouton retour */}
        <Link
          href="/french-lessons/unit-1/lesson-1"
          className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded bg-gray-200 text-gray-700 hover:bg-gray-300"
        >
          ← Leçon précédente
        </Link>

        {/* Bouton prochaine leçon */}
        <Link
          href="/french-lessons/unit-1/lesson-3"
          className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded bg-[#9D4D5D] text-white hover:opacity-95"
        >
          Leçon suivante →
        </Link>
      </div><br/>
    </div>
  );
}
