'use client'
import '@/app/globals.css'
import '@/styles/homelayout.css'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import Navbar2 from '@/components/Navbar'
import HomeBar from '@/components/HomeBar'
import Unitbar from '@/components/Unitbar'

export default function ExercisesHome() {
  const [tab, setTab] = useState('lecon') // 'lecon' | 'niveau'
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('ALL') // ALL | A1 | A2

  const lessons = [
    {
      id: 'l1',
      title: 'Leçon 1 — Moi',
      subtitle: 'Se présenter, nationalités, nombres, épeler',
      href: '/exercices/lecon-1',
      level: 'A1',
      tags: ['bonjour', 'nom', 'âge', 'nationalité', 'alphabet'],
      status: 'live',
    },
    {
      id: 'l2',
      title: 'Leçon 2 — Toi et Moi',
      subtitle: 'Poser des questions, tu/vous, épeler',
      href: '/exercices/lecon-2',
      level: 'A1',
      tags: ['dialogues', 'questions', 'intonation'],
      status: 'soon',
    },
    {
      id: 'l3',
      title: 'Leçon 3 — Ma famille et moi',
      subtitle: 'Famille, description physique, possessifs',
      href: '/exercices/lecon-3',
      level: 'A1',
      tags: ['frère', 'sœur', 'papa', 'mamie', 'adjectifs'],
      status: 'soon',
    },
    {
      id: 'l4',
      title: 'Leçon 4 — Chez moi',
      subtitle: 'Maison, quartier, prépositions de lieu (Jombang)',
      href: '/exercices/lecon-4',
      level: 'A1',
      tags: ['maison', 'rue', 'quartier', 'marché', 'mosquée'],
      status: 'soon',
    },
    {
      id: 'l5',
      title: 'Leçon 5 — La nourriture et moi',
      subtitle: 'Manger/Boire, partitifs, culture (ID/FR)',
      href: '/exercices/lecon-5',
      level: 'A1',
      tags: ['riz', 'nasi goreng', 'sate', 'croissant', 'boissons'],
      status: 'soon',
    },
    {
      id: 'verbes-audio',
      title: 'Verbes & Audio (A1–A2)',
      subtitle: 'Écoute & répète + quiz conjugaison',
      href: '/exercices/verbes-audio',
      level: 'A1',
      tags: ['TTS', 'conjugaison', 'écoute'],
      status: 'live',
    },
  ]

  const niveau = [
    {
      id: 'a1-ecoute',
      title: 'A1 — Écoute / Vocabulaire',
      subtitle: 'Phrases courtes, répétition, questions simples',
      href: '/exercices/a1-ecoute',
      level: 'A1',
      tags: ['écoute', 'dialogues', 'intonation'],
      status: 'soon',
    },
    {
      id: 'a1-grammaire',
      title: 'A1 — Grammaire de base',
      subtitle: 'Être/Avoir, possessifs, prépositions',
      href: '/exercices/a1-grammaire',
      level: 'A1',
      tags: ['être', 'avoir', 'mon/ma/mes'],
      status: 'soon',
    },
    {
      id: 'a2-comprehension',
      title: 'A2 — Compréhension & production',
      subtitle: 'Préférences, déplacements, petites descriptions',
      href: '/exercices/a2-comprehension',
      level: 'A2',
      tags: ['venir', 'partir', 'préférer'],
      status: 'soon',
    },
    {
      id: 'verbes-audio-2',
      title: 'A1–A2 — Verbes & Audio',
      subtitle: 'Banque de verbes avec audio + quiz',
      href: '/exercices/verbes-audio',
      level: 'A2',
      tags: ['TTS', 'conjugaison', 'écoute'],
      status: 'live',
    },
  ]

  const data = tab === 'lecon' ? lessons : niveau

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return data.filter((item) => {
      const matchesLevel = level === 'ALL' || item.level === level
      const inText =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        (item.tags || []).some((t) => t.toLowerCase().includes(q))
      return matchesLevel && inText
    })
  }, [data, level, query])

  return (
    <div>
      <Navbar2 />
      <HomeBar />
      <Unitbar />

      <div className="max-w-5xl mx-auto px-4 py-10">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">Exercices — Accueil</h1>
          <p className="text-sm text-gray-600">
            Jombang 🇮🇩.
          </p>
        </header>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="inline-flex rounded-lg border bg-white overflow-hidden">
            <button
              className={`px-3 py-1.5 text-sm ${tab === 'lecon' ? 'bg-gray-900 text-white' : 'hover:bg-gray-50'}`}
              onClick={() => setTab('lecon')}
            >
              Par leçon
            </button>
            <button
              className={`px-3 py-1.5 text-sm ${tab === 'niveau' ? 'bg-gray-900 text-white' : 'hover:bg-gray-50'}`}
              onClick={() => setTab('niveau')}
            >
              Par niveau (CECRL)
            </button>
          </div>
          <div className="inline-flex rounded-lg border bg-white overflow-hidden">
            {['ALL', 'A1', 'A2'].map((lv) => (
              <button
                key={lv}
                className={`px-3 py-1.5 text-sm ${level === lv ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                onClick={() => setLevel(lv)}
                title={lv === 'ALL' ? 'Tous niveaux' : lv}
              >
                {lv}
              </button>
            ))}
          </div>
          <input
            className="border rounded px-3 py-1 text-sm w-56"
            placeholder="Rechercher (titre, thème, verbe)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>
            Besoin d’un exercice personnalisé ? <Link href="/contact" className="underline">Contactez-nous</Link>
          </p>
        </footer>
      </div>
    </div>
  )
}

function Card({ item }) {
  const isLive = item.status === 'live'
  return (
    <article className="bg-white rounded-xl border shadow-sm p-4 flex flex-col">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold leading-snug">{item.title}</h3>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100">{item.level}</span>
      </div>
      <p className="text-sm text-gray-600 mt-1 flex-1">{item.subtitle}</p>
      <div className="mt-3 flex items-center justify-between">
        {isLive ? (
          <Link
            href={item.href}
            className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded bg-emerald-600 text-white hover:bg-emerald-700"
          >
            Ouvrir
            <span aria-hidden>→</span>
          </Link>
        ) : (
          <button
            type="button"
            disabled
            title="Bientôt disponible"
            className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded bg-gray-200 text-gray-600 cursor-not-allowed"
          >
            Bientôt
          </button>
        )}
        {item.tags && (
          <div className="hidden sm:flex flex-wrap gap-1">
            {item.tags.slice(0, 3).map((t) => (
              <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-gray-50 border">{t}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
