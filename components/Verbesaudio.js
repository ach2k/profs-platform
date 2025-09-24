'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import Navbar2 from '@/components/Navbar'
import HomeBar from '@/components/HomeBar'
import Unitbar from '@/components/Unitbar'

/* ========= TTS (Web Speech API) ========= */
function useTTS() {
  const [voices, setVoices] = useState([])
  const [selected, setSelected] = useState(null)
  const [rate, setRate] = useState(0.95)
  const [pitch, setPitch] = useState(1)

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    const synth = window.speechSynthesis
    function loadVoices() {
      const list = synth.getVoices()
      if (list && list.length) {
        setVoices(list)
        const fr = list.find((v) => (v.lang || '').toLowerCase().startsWith('fr')) || list[0]
        setSelected(fr)
      }
    }
    loadVoices()
    synth.onvoiceschanged = loadVoices
    return () => { synth.onvoiceschanged = null }
  }, [])

  const speak = (text) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = (selected && selected.lang) || 'fr-FR'
    if (selected) u.voice = selected
    u.rate = rate
    u.pitch = pitch
    window.speechSynthesis.speak(u)
  }

  return { voices, selected, setSelected, rate, setRate, pitch, setPitch, speak }
}

/* ========= Données ========= */
const VERBS = [
  { inf: 'être', gloss_id: 'menjadi/berada', level: 'A1', examples: [{ fr: 'Je suis étudiant.' }] },
  { inf: 'avoir', gloss_id: 'punya/memiliki', level: 'A1', examples: [{ fr: 'J’ai deux frères.' }] },
  { inf: 'aller', gloss_id: 'pergi', level: 'A1', examples: [{ fr: 'Je vais à l’école.' }] },
  { inf: 'faire', gloss_id: 'melakukan/membuat', level: 'A1', examples: [{ fr: 'Nous faisons du sport.' }] },
  { inf: 's’appeler', gloss_id: 'bernama', level: 'A1', examples: [{ fr: 'Je m’appelle Rina.' }] },
  { inf: 'habiter', gloss_id: 'tinggal', level: 'A1', examples: [{ fr: 'J’habite à Jombang.' }] },
  { inf: 'parler', gloss_id: 'berbicara', level: 'A1', examples: [{ fr: 'Ils parlent français.' }] },
  { inf: 'manger', gloss_id: 'makan', level: 'A1', examples: [{ fr: 'Je mange du riz.' }] },
  { inf: 'boire', gloss_id: 'minum', level: 'A1', examples: [{ fr: 'Elle boit de l’eau.' }] },
  { inf: 'prendre', gloss_id: 'mengambil/mengonsumsi', level: 'A1', examples: [{ fr: 'Je prends un café.' }] },
  { inf: 'venir', gloss_id: 'datang', level: 'A2', examples: [{ fr: 'Tu viens demain ?' }] },
  { inf: 'partir', gloss_id: 'berangkat', level: 'A2', examples: [{ fr: 'Nous partons à huit heures.' }] },
  { inf: 'voir', gloss_id: 'melihat', level: 'A2', examples: [{ fr: 'Je vois mes amis.' }] },
  { inf: 'vouloir', gloss_id: 'ingin', level: 'A2', examples: [{ fr: 'Ils veulent un jus.' }] },
  { inf: 'pouvoir', gloss_id: 'bisa/dapat', level: 'A2', examples: [{ fr: 'Je peux répéter.' }] },
  { inf: 'aimer', gloss_id: 'suka/menyukai', level: 'A1', examples: [{ fr: 'J’aime le nasi goreng.' }] },
  { inf: 'préférer', gloss_id: 'lebih suka', level: 'A2', examples: [{ fr: 'Je préfère le thé.' }] },
  { inf: 'étudier', gloss_id: 'belajar', level: 'A1', examples: [{ fr: 'Nous étudions le français.' }] },
  { inf: 'travailler', gloss_id: 'bekerja', level: 'A1', examples: [{ fr: 'Mon père travaille ici.' }] },
]

const CONJ = {
  être: { je: 'suis', tu: 'es', il: 'est', elle: 'est', nous: 'sommes', vous: 'êtes', ils: 'sont', elles: 'sont' },
  avoir: { je: 'ai', tu: 'as', il: 'a', elle: 'a', nous: 'avons', vous: 'avez', ils: 'ont', elles: 'ont' },
  aller: { je: 'vais', tu: 'vas', il: 'va', elle: 'va', nous: 'allons', vous: 'allez', ils: 'vont', elles: 'vont' },
  faire: { je: 'fais', tu: 'fais', il: 'fait', elle: 'fait', nous: 'faisons', vous: 'faites', ils: 'font', elles: 'font' },
  parler: { je: 'parle', tu: 'parles', il: 'parle', elle: 'parle', nous: 'parlons', vous: 'parlez', ils: 'parlent', elles: 'parlent' },
  habiter: { je: 'habite', tu: 'habites', il: 'habite', elle: 'habite', nous: 'habitons', vous: 'habitez', ils: 'habitent', elles: 'habitent' },
  manger: { je: 'mange', tu: 'manges', il: 'mange', elle: 'mange', nous: 'mangeons', vous: 'mangez', ils: 'mangent', elles: 'mangent' },
  boire: { je: 'bois', tu: 'bois', il: 'boit', elle: 'boit', nous: 'buvons', vous: 'buvez', ils: 'boivent', elles: 'boivent' },
  prendre: { je: 'prends', tu: 'prends', il: 'prend', elle: 'prend', nous: 'prenons', vous: 'prenez', ils: 'prennent', elles: 'prennent' },
  venir: { je: 'viens', tu: 'viens', il: 'vient', elle: 'vient', nous: 'venons', vous: 'venez', ils: 'viennent', elles: 'viennent' },
  partir: { je: 'pars', tu: 'pars', il: 'part', elle: 'part', nous: 'partons', vous: 'partez', ils: 'partent', elles: 'partent' },
  aimer: { je: 'aime', tu: 'aimes', il: 'aime', elle: 'aime', nous: 'aimons', vous: 'aimez', ils: 'aiment', elles: 'aiment' },
  étudier: { je: 'étudie', tu: 'étudies', il: 'étudie', elle: 'étudie', nous: 'étudions', vous: 'étudiez', ils: 'étudient', elles: 'étudient' },
}

/* ========= Utils ========= */
function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5)
}

/* ========= Sous-composants ========= */
function QuizRecognizeVerb({ speak }) {
  const pool = useMemo(
    () => VERBS.flatMap((v) => v.examples.map((e) => ({ verb: v.inf, sentence: e.fr }))),
    []
  )
  const [item, setItem] = useState(null)
  const [choices, setChoices] = useState([])
  const [result, setResult] = useState(null)

  useEffect(() => {
    const it = pool[Math.floor(Math.random() * pool.length)]
    setItem(it)
  }, [pool])

  useEffect(() => {
    if (!item) return
    const others = shuffle(VERBS.map((v) => v.inf).filter((x) => x !== item.verb)).slice(0, 3)
    setChoices(shuffle([item.verb, ...others]))
    setResult(null)
  }, [item])

  if (!item) return null

  return (
    <section className="mb-10">
      <h2 className="text-xl font-semibold mb-3">2) Quiz — Reconnais le verbe</h2>
      <div className="bg-white rounded-xl shadow-sm p-4">
        <p className="text-sm text-gray-600">Écoute la phrase, puis choisis le verbe correspondant.</p>
        <div className="mt-3 flex items-center gap-3">
          <button onClick={() => speak(item.sentence)} className="px-3 py-1.5 text-sm rounded bg-emerald-600 text-white hover:bg-emerald-700">
            ▶︎ Écouter la phrase
          </button>
          <span className="text-xs text-gray-500">Astuce : réécoute autant que tu veux.</span>
        </div>
        <div className="mt-4 grid sm:grid-cols-4 gap-2">
          {choices.map((c) => (
            <button
              key={c}
              onClick={() => setResult(c === item.verb ? 'correct' : 'wrong')}
              className={`px-3 py-2 rounded border text-sm hover:bg-gray-50 ${result && (c === item.verb ? 'border-emerald-600' : 'border-gray-200')}`}
            >
              {c}
            </button>
          ))}
        </div>
        {result && (
          <div className={`mt-3 text-sm ${result === 'correct' ? 'text-emerald-700' : 'text-rose-700'}`}>
            {result === 'correct' ? '✔️ Bravo !' : '✖️ Essaie encore.'}
          </div>
        )}
        <div className="mt-4 flex gap-3">
          <button
            onClick={() => {
              const it = pool[Math.floor(Math.random() * pool.length)]
              setItem(it)
            }}
            className="px-3 py-1.5 text-sm rounded bg-gray-800 text-white hover:bg-black"
          >
            Nouvelle phrase
          </button>
          <button onClick={() => speak(item.sentence)} className="px-3 py-1.5 text-sm rounded bg-indigo-600 text-white hover:bg-indigo-700">
            Réécouter
          </button>
        </div>
      </div>
    </section>
  )
}

function ConjugaisonQuiz({ speak }) {
  const VERBS_FOR_QUIZ = Object.keys(CONJ)
  const PRONOUNS = ['je', 'tu', 'il', 'elle', 'nous', 'vous', 'ils', 'elles']

  const makeQuestion = () => {
    const verb = VERBS_FOR_QUIZ[Math.floor(Math.random() * VERBS_FOR_QUIZ.length)]
    const pro = PRONOUNS[Math.floor(Math.random() * PRONOUNS.length)]
    const answer = `${pro} ${CONJ[verb][pro]}`
    const distractors = shuffle(
      VERBS_FOR_QUIZ.filter((v) => v !== verb).slice(0, 3).map((v) => `${pro} ${CONJ[v][pro]}`)
    )
    return { verb, pro, answer, choices: shuffle([answer, ...distractors]) }
  }

  const [q, setQ] = useState(null)

  useEffect(() => {
    setQ(makeQuestion())
  }, [])

  if (!q) return null

  return (
    <section className="mb-14">
      <h2 className="text-xl font-semibold mb-3">3) Conjugaison express (présent)</h2>
      <div className="bg-white rounded-xl shadow-sm p-4">
        <p className="text-sm text-gray-600">
          Choisis la bonne forme pour le verbe <b>{q.verb}</b> avec le pronom <b>{q.pro}</b>.
        </p>
        <div className="mt-3 grid sm:grid-cols-4 gap-2">
          {q.choices.map((c) => (
            <button
              key={c}
              onClick={() => setQ((prev) => ({ ...prev, result: c === q.answer ? 'correct' : 'wrong' }))}
              className={`px-3 py-2 rounded border text-sm hover:bg-gray-50 ${
                q.result && (c === q.answer ? 'border-emerald-600' : 'border-gray-200')
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        {q.result && (
          <div className={`mt-3 text-sm ${q.result === 'correct' ? 'text-emerald-700' : 'text-rose-700'}`}>
            {q.result === 'correct' ? '✔️ Bien joué !' : '✖️ Pas cette fois.'}
          </div>
        )}
        <div className="mt-4 flex gap-3 items-center">
          <button
            onClick={() => setQ(makeQuestion())}
            className="px-3 py-1.5 text-sm rounded bg-gray-800 text-white hover:bg-black"
          >
            Nouvelle question
          </button>
          <button onClick={() => speak(q.answer)} className="px-3 py-1.5 text-sm rounded bg-indigo-600 text-white hover:bg-indigo-700">
            ▶︎ Écouter la bonne forme
          </button>
        </div>
      </div>
    </section>
  )
}

/* ========= Composant principal ========= */
export default function VerbesAudio() {
  const { voices, selected, setSelected, rate, setRate, pitch, setPitch, speak } = useTTS()
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return VERBS
    return VERBS.filter((v) => v.inf.toLowerCase().includes(q) || v.gloss_id.toLowerCase().includes(q))
  }, [search])

  return (
    <div className="bg-[#fafafa] min-h-screen">
      {/* --- Barres du haut (comme d’hab) --- */}
      <Navbar2 />
      <HomeBar />
      <Unitbar />

      <main className="max-w-5xl mx-auto px-4 py-8">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">EXERCICES – Verbes & audio</h1>
          <p className="text-sm text-gray-600">
            Écouter, répéter, reconnaître les verbes, et pratiquer la conjugaison (A1–A2). Contexte : Jombang 🇮🇩.
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3 bg-gray-50 p-3 rounded-lg">
            <label className="text-sm">
              Voix :
              <select
                className="ml-2 border rounded px-2 py-1 text-sm"
                value={(selected && selected.name) || ''}
                onChange={(e) => {
                  const v = voices.find((x) => x.name === e.target.value) || null
                  setSelected(v)
                }}
              >
                {voices.length === 0 && <option>(TTS indisponible)</option>}
                {[...voices.filter((v) => (v.lang || '').toLowerCase().startsWith('fr')),
                  ...voices.filter((v) => !(v.lang || '').toLowerCase().startsWith('fr'))].map((v) => (
                  <option key={v.name} value={v.name}>
                    {v.name} — {v.lang}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm">
              Vitesse :
              <input type="range" min={0.7} max={1.2} step={0.05} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="ml-2 align-middle" />
              <span className="ml-2 text-xs">{rate.toFixed(2)}x</span>
            </label>
            <label className="text-sm">
              Hauteur :
              <input type="range" min={0.8} max={1.2} step={0.05} value={pitch} onChange={(e) => setPitch(Number(e.target.value))} className="ml-2 align-middle" />
              <span className="ml-2 text-xs">{pitch.toFixed(2)}</span>
            </label>
          </div>
        </header>

        {/* 1) Écoute & répète */}
        <section className="mb-10">
          <div className="flex items-end justify-between gap-3 mb-3">
            <h2 className="text-xl font-semibold">1) Écoute & répète</h2>
            <input
              className="border rounded px-3 py-1 text-sm w-56"
              placeholder="Rechercher un verbe (id/fr)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {filtered.map((v) => (
              <article key={v.inf} className="bg-white rounded-xl shadow-sm p-4">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-semibold">
                    {v.inf} <span className="text-xs text-gray-500">({v.gloss_id})</span>
                  </h3>
                  {v.level && <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100">{v.level}</span>}
                </div>
                <div className="mt-2 space-y-2">
                  {v.examples.map((ex, i) => (
                    <div key={i} className="flex items-center justify-between gap-2 bg-gray-50 rounded p-2">
                      <p className="text-sm">{ex.fr}</p>
                      <button onClick={() => speak(ex.fr)} className="text-xs px-2 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700">
                        ▶︎ Écouter
                      </button>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 2) Quiz verbe */}
        <QuizRecognizeVerb speak={speak} />

        {/* 3) Quiz conjugaison */}
        <ConjugaisonQuiz speak={speak} />

        <footer className="mt-12 text-center text-sm text-gray-500">
          <p><Link href="/exercices">← Accueil des exercices</Link></p>
        </footer>
      </main>
    </div>
  )
}
