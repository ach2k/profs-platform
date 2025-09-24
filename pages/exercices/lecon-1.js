'use client'
import '@/app/globals.css'
import '@/styles/homelayout.css'
import Navbar2 from '@/components/Navbar'
import HomeBar from '@/components/HomeBar'
import Unitbar from '@/components/Unitbar'
import Link from 'next/link'
import { useMemo, useState } from 'react'

/* ---------------------------------------------
   Petites briques UI
--------------------------------------------- */
function Shell({ children }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <header className="mb-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffcdcd] text-[#9D4D5D] text-xs font-semibold">
          A1 • Leçon 1
        </div>
        <h1 className="text-2xl font-bold mt-2">Exercices — Moi</h1>
        <p className="text-sm text-gray-600">
          Verbes <b>être</b> & <b>avoir</b> • + verbes courants en <b>-ER</b> (présent)
        </p>
      </header>
      {children}
    </div>
  )
}

function Section({ title, badge, tone = 'pink', children }) {
  const colors = {
    pink: 'border-[#f1b5bf] bg-[#fff5f6]',
    yellow: 'border-[#f7d08a] bg-[#fffaf0]',
    gray: 'border-gray-200 bg-gray-50',
    white: 'border-gray-200 bg-white',
  }
  return (
    <section className={`mb-6 rounded-xl border ${colors[tone]} p-5`}>
      <div className="flex items-center gap-2 mb-3">
        {badge && (
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#ffcdcd] text-[#9D4D5D] font-semibold">
            {badge}
          </span>
        )}
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
      {children}
    </section>
  )
}

function Pill({ children }) {
  return (
    <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 border">{children}</span>
  )
}

/* ---------------------------------------------
   EXO 1 — Choisir (être/avoir)
--------------------------------------------- */
const CHOICE_QUESTIONS = [
  { id: 'q1', text: 'Je ___ indonésien.', options: ['suis', 'ai'], answer: 'suis', tip: 'Après « je », on dit « je suis » (être).' },
  { id: 'q2', text: 'Tu ___ 15 ans.', options: ['as', 'es'], answer: 'as', tip: 'On a un âge → avoir.' },
  { id: 'q3', text: 'Il ___ étudiant.', options: ['est', 'a'], answer: 'est', tip: 'Attribut du sujet → être.' },
  { id: 'q4', text: 'Nous ___ 20 ans.', options: ['avons', 'sommes'], answer: 'avons', tip: 'Âge → avoir.' },
  { id: 'q5', text: 'Vous ___ français ?', options: ['êtes', 'avez'], answer: 'êtes', tip: 'Nationalité → être.' },
  { id: 'q6', text: 'Elles ___ un cours de français aujourd’hui.', options: ['sont', 'ont'], answer: 'ont', tip: 'Possession/plan → avoir.' },
]

/* ---------------------------------------------
   EXO 2 — Trous (être/avoir)
--------------------------------------------- */
const GAP_QUESTIONS = [
  { id: 'g1', textBefore: 'Bonjour ! Je ', gap: '___', textAfter: ' Lina. (être)', answer: 'suis', accept: ['suis'] },
  { id: 'g2', textBefore: 'J’', gap: '___', textAfter: ' 16 ans. (avoir)', answer: 'ai', accept: ['ai'] },
  { id: 'g3', textBefore: 'Nous ', gap: '___', textAfter: ' étudiants en anglais. (être)', answer: 'sommes', accept: ['sommes'] },
  { id: 'g4', textBefore: 'Mon frère ', gap: '___', textAfter: ' 18 ans. (avoir)', answer: 'a', accept: ['a'] },
  { id: 'g5', textBefore: 'Vous ', gap: '___', textAfter: ' indonésiens ? (être)', answer: 'êtes', accept: ['etes', 'êtes'] },
]

/* ---------------------------------------------
   MINI-LEÇON — Verbes courants en -ER
--------------------------------------------- */
const ER_ENDINGS = [
  { p: 'je', end: '-e' },
  { p: 'tu', end: '-es' },
  { p: 'il/elle', end: '-e' },
  { p: 'nous', end: '-ons' },
  { p: 'vous', end: '-ez' },
  { p: 'ils/elles', end: '-ent' },
]

const ER_MODELS = [
  { verb: 'parler', forms: ['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'] },
  { verb: 'aimer',  forms: ['aime',  'aimes',  'aime',  'aimons',  'aimez',  'aiment'] },
  { verb: 'habiter',forms: ['habite','habites','habite','habitons','habitez','habitent'] },
]

/* ---------------------------------------------
   EXO 3A — Choix (verbes en -ER)
--------------------------------------------- */
const ER_CHOICE = [
  { id: 'e1', text: 'Je ___ à Jombang. (habiter)', options: ['habite', 'habites'], answer: 'habite' },
  { id: 'e2', text: 'Tu ___ le français ? (aimer)', options: ['aimes', 'aime'], answer: 'aimes' },
  { id: 'e3', text: 'Nous ___ en classe. (parler)', options: ['parlez', 'parlons'], answer: 'parlons' },
  { id: 'e4', text: 'Vous ___ doucement. (parler)', options: ['parlez', 'parlons'], answer: 'parlez' },
  { id: 'e5', text: 'Ils ___ près du marché. (habiter)', options: ['habitent', 'habite'], answer: 'habitent' },
]

/* ---------------------------------------------
   EXO 3B — Trous (verbes en -ER)
--------------------------------------------- */
const ER_GAPS = [
  { id: 'eg1', before: 'Elle ', after: ' à Surabaya. (habiter)', answer: 'habite', accept: ['habite'] },
  { id: 'eg2', before: 'Nous ', after: ' le français à l’école. (étudier → traiter comme -er)', answer: 'étudions', accept: ['etudions','étudions'] },
  { id: 'eg3', before: 'Je ', after: ' le café. (aimer)', answer: 'aime', accept: ['aime'] },
  { id: 'eg4', before: 'Vous ', after: ' avec le professeur. (parler)', answer: 'parlez', accept: ['parlez'] },
  { id: 'eg5', before: 'Elles ', after: ' la musique française. (aimer)', answer: 'aiment', accept: ['aiment'] },
]

/* ---------------------------------------------
   Page
--------------------------------------------- */
export default function ExercicesLecon1() {
  // Exo 1 (être/avoir - choix)
  const [choices, setChoices] = useState({})
  const [checked1, setChecked1] = useState(false)

  // Exo 2 (être/avoir - trous)
  const [gaps, setGaps] = useState({})
  const [checked2, setChecked2] = useState(false)

  // Exo 3A (ER - choix)
  const [erChoices, setErChoices] = useState({})
  const [checked3a, setChecked3a] = useState(false)

  // Exo 3B (ER - trous)
  const [erGaps, setErGaps] = useState({})
  const [checked3b, setChecked3b] = useState(false)

  // Scores
  const score1 = useMemo(
    () => CHOICE_QUESTIONS.reduce((acc, q) => acc + (choices[q.id] === q.answer ? 1 : 0), 0),
    [choices]
  )
  const score2 = useMemo(
    () =>
      GAP_QUESTIONS.reduce((acc, q) => {
        const val = (gaps[q.id] || '').trim().toLowerCase()
        const ok = q.accept.map((x) => x.toLowerCase()).includes(val)
        return acc + (ok ? 1 : 0)
      }, 0),
    [gaps]
  )
  const score3a = useMemo(
    () => ER_CHOICE.reduce((acc, q) => acc + (erChoices[q.id] === q.answer ? 1 : 0), 0),
    [erChoices]
  )
  const score3b = useMemo(
    () =>
      ER_GAPS.reduce((acc, q) => {
        const val = (erGaps[q.id] || '').trim().toLowerCase().replaceAll('’', "'")
        const ok = q.accept.map((x) => x.toLowerCase().replaceAll('’', "'")).includes(val)
        return acc + (ok ? 1 : 0)
      }, 0),
    [erGaps]
  )

  function resetAll() {
    setChoices({}); setChecked1(false)
    setGaps({}); setChecked2(false)
    setErChoices({}); setChecked3a(false)
    setErGaps({}); setChecked3b(false)
  }

  return (
    <div className="bg-[#fafafa] min-h-screen">
      <Navbar2 />
      <HomeBar />
      <Unitbar />

      <Shell>
        {/* Bandeau info */}
        <div className="mb-6 rounded-xl border bg-white p-4 flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Objectif : consolider <b>être/avoir</b> + découvrir/pratiquer des verbes fréquents en <b>-ER</b>.
          </div>
          <button onClick={resetAll} className="text-sm px-3 py-1.5 rounded bg-gray-100 hover:bg-gray-200">
            Réinitialiser
          </button>
        </div>

        {/* EXO 1 */}
        <Section title="Choisis la bonne forme (être / avoir)" badge="Exercice 1" tone="pink">
          <p className="text-sm text-gray-600 mb-3">
            Coche la bonne réponse. <Pill>être</Pill> <Pill>avoir</Pill>
          </p>
          <ul className="space-y-3">
            {CHOICE_QUESTIONS.map((q, i) => {
              const picked = choices[q.id]
              const isCorrect = picked === q.answer
              const show = checked1 && picked
              return (
                <li key={q.id} className="bg-white rounded-lg border p-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm"><b>{i + 1}.</b> {q.text}</span>
                    <div className="flex gap-2">
                      {q.options.map((opt) => (
                        <label
                          key={opt}
                          className={`text-sm px-3 py-1.5 rounded border cursor-pointer ${
                            picked === opt ? 'bg-gray-900 text-white' : 'bg-gray-50 hover:bg-gray-100'
                          }`}
                        >
                          <input
                            type="radio"
                            name={q.id}
                            className="hidden"
                            onChange={() => setChoices((s) => ({ ...s, [q.id]: opt }))}
                            checked={picked === opt}
                          />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </div>
                  {show && (
                    <p className={`mt-2 text-xs ${isCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {isCorrect ? '✅ Correct' : `❌ Réponse : ${q.answer}. ${q.tip}`}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="mt-4 flex items-center gap-3">
            <button onClick={() => setChecked1(true)} className="px-3 py-1.5 text-sm rounded bg-[#9D4D5D] text-white hover:opacity-95">
              Corriger
            </button>
            {checked1 && <span className="text-sm text-gray-700">Score : <b>{score1}</b> / {CHOICE_QUESTIONS.length}</span>}
          </div>
        </Section>

        {/* EXO 2 */}
        <Section title="Complète avec la bonne forme (être / avoir)" badge="Exercice 2" tone="yellow">
          <p className="text-sm text-gray-600 mb-3">Écris uniquement le verbe : <i>suis, ai, sommes…</i></p>
          <ul className="space-y-3">
            {GAP_QUESTIONS.map((q, i) => {
              const val = gaps[q.id] || ''
              const ok = q.accept.map((x) => x.toLowerCase()).includes(val.trim().toLowerCase())
              return (
                <li key={q.id} className="bg-white rounded-lg border p-3">
                  <label className="text-sm block">
                    <b>{i + 1}.</b> {q.textBefore}
                    <input
                      value={val}
                      onChange={(e) => setGaps((s) => ({ ...s, [q.id]: e.target.value }))}
                      className="mx-2 border rounded px-2 py-1 text-sm"
                      placeholder="..."
                    />
                    {q.textAfter}
                  </label>
                  {checked2 && (
                    <p className={`mt-2 text-xs ${ok ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {ok ? '✅ Correct' : `❌ Réponse : ${q.answer}`}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="mt-4 flex items-center gap-3">
            <button onClick={() => setChecked2(true)} className="px-3 py-1.5 text-sm rounded bg-[#9D4D5D] text-white hover:opacity-95">
              Corriger
            </button>
            {checked2 && <span className="text-sm text-gray-700">Score : <b>{score2}</b> / {GAP_QUESTIONS.length}</span>}
          </div>
        </Section>

        {/* MINI-LEÇON ER */}
        <Section title="Les verbes en -ER (présent)" badge="Mini-leçon" tone="white">
          <p className="text-sm text-gray-700 mb-3">
            Radical + terminaisons : <b>-e, -es, -e, -ons, -ez, -ent</b>. (Ex. <i>parler, aimer, habiter</i>)
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-lg border bg-white p-3">
              <h3 className="font-semibold mb-2">Terminaisons</h3>
              <ul className="grid grid-cols-2 text-sm gap-y-1">
                {ER_ENDINGS.map((r) => (
                  <li key={r.p} className="flex items-center justify-between pr-2">
                    <span>{r.p}</span>
                    <span className="font-medium">{r.end}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border bg-white p-3">
              <h3 className="font-semibold mb-2">Modèles</h3>
              <div className="grid grid-cols-3 gap-2 text-sm">
                <div className="font-semibold">parler</div>
                <div className="font-semibold">aimer</div>
                <div className="font-semibold">habiter</div>
                {Array.from({ length: 6 }).map((_, i) => (
                  <>
                    <div key={`p${i}`} className="text-gray-700">{ER_MODELS[0].forms[i]}</div>
                    <div key={`a${i}`} className="text-gray-700">{ER_MODELS[1].forms[i]}</div>
                    <div key={`h${i}`} className="text-gray-700">{ER_MODELS[2].forms[i]}</div>
                  </>
                ))}
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Astuce : pour <i>nous</i> et <i>vous</i>, regarde bien <b>-ons / -ez</b>. Pluriel 3ᵉ personne : <b>-ent</b> (muet).
          </p>
        </Section>

        {/* EXO 3A — ER (choix) */}
        <Section title="Verbes en -ER : choisis la bonne forme" badge="Exercice 3A" tone="pink">
          <ul className="space-y-3">
            {ER_CHOICE.map((q, i) => {
              const picked = erChoices[q.id]
              const isCorrect = picked === q.answer
              const show = checked3a && picked
              return (
                <li key={q.id} className="bg-white rounded-lg border p-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm"><b>{i + 1}.</b> {q.text}</span>
                    <div className="flex gap-2">
                      {q.options.map((opt) => (
                        <label
                          key={opt}
                          className={`text-sm px-3 py-1.5 rounded border cursor-pointer ${
                            picked === opt ? 'bg-gray-900 text-white' : 'bg-gray-50 hover:bg-gray-100'
                          }`}
                        >
                          <input
                            type="radio"
                            name={q.id}
                            className="hidden"
                            onChange={() => setErChoices((s) => ({ ...s, [q.id]: opt }))}
                            checked={picked === opt}
                          />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </div>
                  {show && (
                    <p className={`mt-2 text-xs ${isCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {isCorrect ? '✅ Correct' : `❌ Réponse : ${q.answer}`}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="mt-4 flex items-center gap-3">
            <button onClick={() => setChecked3a(true)} className="px-3 py-1.5 text-sm rounded bg-[#9D4D5D] text-white hover:opacity-95">
              Corriger
            </button>
            {checked3a && <span className="text-sm text-gray-700">Score : <b>{score3a}</b> / {ER_CHOICE.length}</span>}
          </div>
        </Section>

        {/* EXO 3B — ER (trous) */}
        <Section title="Verbes en -ER : complète" badge="Exercice 3B" tone="yellow">
          <ul className="space-y-3">
            {ER_GAPS.map((q, i) => {
              const val = erGaps[q.id] || ''
              const ok = q.accept.map((x) => x.toLowerCase()).includes(val.trim().toLowerCase().replaceAll('’', "'"))
              return (
                <li key={q.id} className="bg-white rounded-lg border p-3">
                  <label className="text-sm block">
                    <b>{i + 1}.</b> {q.before}
                    <input
                      value={val}
                      onChange={(e) => setErGaps((s) => ({ ...s, [q.id]: e.target.value }))}
                      className="mx-2 border rounded px-2 py-1 text-sm"
                      placeholder="forme"
                    />
                    {q.after}
                  </label>
                  {checked3b && (
                    <p className={`mt-2 text-xs ${ok ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {ok ? '✅ Correct' : `❌ Réponse : ${q.answer}`}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="mt-4 flex items-center gap-3">
            <button onClick={() => setChecked3b(true)} className="px-3 py-1.5 text-sm rounded bg-[#9D4D5D] text-white hover:opacity-95">
              Corriger
            </button>
            {checked3b && <span className="text-sm text-gray-700">Score : <b>{score3b}</b> / {ER_GAPS.length}</span>}
          </div>
        </Section>

        {/* Bilan */}
        {(checked1 || checked2 || checked3a || checked3b) && (
          <div className="rounded-xl border bg-white p-4 text-sm">
            <p className="font-semibold mb-2">Bilan</p>
            <ul className="space-y-1">
              <li>Ex. 1 — Être/Avoir (choix) : <b>{score1}</b> / {CHOICE_QUESTIONS.length}</li>
              <li>Ex. 2 — Être/Avoir (trous) : <b>{score2}</b> / {GAP_QUESTIONS.length}</li>
              <li>Ex. 3A — -ER (choix) : <b>{score3a}</b> / {ER_CHOICE.length}</li>
              <li>Ex. 3B — -ER (trous) : <b>{score3b}</b> / {ER_GAPS.length}</li>
            </ul>
            <p className="mt-3 text-gray-600">
              Réutilise ces verbes pour te présenter : <i>j’habite à…, j’aime…, nous parlons…</i>
            </p>
          </div>
        )}

        {/* Nav */}
        <div className="mt-10 flex justify-between">
          <Link href="/exercices" className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded bg-gray-100 hover:bg-gray-200">
            ← Retour aux exercices
          </Link>
          <Link href="/french-lessons/unit-1/lesson-1" className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded bg-[#9D4D5D] text-white hover:opacity-95">
            Revoir la leçon →
          </Link>
        </div>
      </Shell>
    </div>
  )
}
