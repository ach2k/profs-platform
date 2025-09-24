'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import Navbar2 from '@/components/Navbar'
import HomeBar from '@/components/HomeBar'
import Unitbar from '@/components/Unitbar'

/** Associe un visuel à chaque article (facultatif pour les non-renseignés) */
const IMAGE_BY_POST = {
  'atelier-cuisine': '/toast.png',
  'concours-dictee': '/dictee.png',     // si tu as un fichier (sinon laisse vide)
  'semaine-lecture': '/lecture.png',    // idem
  'sortie-marche': '/panier.png',       // idem
  'parents-guide': '/toast.png',
  'parents-guide': '/panier.png',
  // 'parents-guide': '/.png',
}

const POSTS = [
  {
    id: 'atelier-cuisine',
    title: 'Atelier de cuisine',
    excerpt:
      'Retour en images sur notre atelier dans lequel les élèves ont pu cuisiner !',
    href: '/social-blog/atelier-cuisine',
    date: '2025-03-02',
    category: 'Ateliers',
    tags: ['cuisine', 'culture', 'A1-A2'],
    featured: true,
  },
  {
    id: 'concours-dictee',
    title: 'Concours de dictée (A1–A2) — résultats & conseils',
    excerpt:
      'Bravo aux participants ! On partage ici les résultats, les erreurs fréquentes, et des conseils pour progresser.',
    href: '/blog/concours-dictee',
    date: '2025-02-18',
    category: 'Concours',
    tags: ['dictée', 'orthographe', 'parents'],
  },
  {
    id: 'semaine-lecture',
    title: 'Semaine de la lecture : petites histoires, grands progrès',
    excerpt:
      'Comment 10 minutes de lecture par jour transforment la compréhension — nos supports à imprimer.',
    href: '/blog/semaine-lecture',
    date: '2025-02-05',
    category: 'Vie de classe',
    tags: ['lecture', 'stratégies', 'A1'],
  },
  {
    id: 'sortie-marche',
    title: 'Sortie au marché (Jombang) : le français hors de la classe',
    excerpt:
      'Demander le prix, comparer, remercier… une activité actionnelle simple à refaire en famille le week-end.',
    href: '/blog/sortie-marche',
    date: '2025-01-28',
    category: 'Ateliers',
    tags: ['oral', 'projets', 'parents'],
  },
  {
    id: 'parents-guide',
    title: 'Atelier cuisine : crêpes & nasi goreng',
    excerpt: 'Peser, mélanger, goûter… et surtout échanger en français !',
    href: '/blog/parents-guide',
    date: '2025-01-12',
    category: 'Parents',
    tags: ['parents', 'méthode', 'A1'],
  },
]

const CATEGORIES = ['Tous', 'Ateliers', 'Concours', 'Vie de classe', 'Parents']

export default function BlogHome() {
  const [cat, setCat] = useState('Tous')
  const [q, setQ] = useState('')
  const [tag, setTag] = useState('')

  const filtered = useMemo(() => {
    const search = q.trim().toLowerCase()
    return POSTS.filter((p) => {
      const okCat = cat === 'Tous' || p.category === cat
      const okTag = !tag || (p.tags || []).includes(tag)
      const okSearch =
        !search ||
        p.title.toLowerCase().includes(search) ||
        p.excerpt.toLowerCase().includes(search) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(search))
      return okCat && okTag && okSearch
    }).sort((a, b) =>
      b.featured === a.featured ? b.date.localeCompare(a.date) : Number(b.featured) - Number(a.featured)
    )
  }, [cat, tag, q])

  const featured = filtered.find((p) => p.featured)
  const rest = filtered.filter((p) => p.id !== featured?.id)

  return (
    <div className="bg-[#fafafa] min-h-screen">
      <Navbar2 />
      <HomeBar />
      <Unitbar />

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Hero */}
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-[#9D4D5D]">Le blog — Infos & vie de l’école</h1>
          <p className="text-sm text-gray-600 mt-1">
            Activités, concours, idées pour la maison : un espace pensé pour les <b>parents</b> et les{' '}
            <b>enseignants</b>.
          </p>
        </header>

        {/* Filtres */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="inline-flex rounded-lg border bg-white overflow-hidden">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => {
                  setCat(c)
                  setTag('')
                }}
                className={`px-3 py-1.5 text-sm ${
                  cat === c ? 'bg-[#ffcdcd] text-[#9D4D5D] font-medium' : 'hover:bg-gray-50'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Rechercher un article (atelier, dictée...)"
            className="border rounded px-3 py-1.5 text-sm w-72 bg-white"
          />
        </div>

        {/* À la une */}
        {featured && (
          <article className="mb-8 grid md:grid-cols-5 gap-4 rounded-2xl border bg-white shadow-sm overflow-hidden">
            {/* Image plein cadre, coins arrondis via overflow du parent */}
            <div className="md:col-span-2 h-44 md:h-64">
              {IMAGE_BY_POST[featured.id] ? (
                <img
                  src={IMAGE_BY_POST[featured.id]}
                  alt={`Illustration : ${featured.title}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#ffcdcd] to-white flex items-center justify-center">
                  <span className="text-[#9D4D5D] text-sm font-semibold tracking-wider uppercase">À la une</span>
                </div>
              )}
            </div>

            {/* Contenu */}
            <div className="md:col-span-3 p-5">
              <div className="flex gap-2 items-center text-xs text-gray-500">
                <span className="px-2 py-0.5 rounded-full bg-[#ffefef] text-[#9D4D5D]">{featured.category}</span>
                <time dateTime={featured.date}>{formatDate(featured.date)}</time>
              </div>
              <h2 className="text-xl font-bold mt-1">{featured.title}</h2>
              <p className="text-sm text-gray-700 mt-2">{featured.excerpt}</p>
              <div className="mt-3 flex items-center gap-2">
                {(featured.tags || []).map((t) => (
                  <TagPill key={t} label={t} active={tag === t} onClick={() => setTag(tag === t ? '' : t)} />
                ))}
              </div>
              <Link
                href={featured.href}
                className="inline-flex items-center gap-2 mt-4 text-sm px-3 py-2 rounded-md bg-[#9D4D5D] text-white hover:opacity-90"
              >
                Lire l’article <span aria-hidden>→</span>
              </Link>
            </div>
          </article>
        )}

        {/* Grille d’articles */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rest.map((p) => (
            <ArticleCard key={p.id} post={p} onPickTag={(t) => setTag(tag === t ? '' : t)} activeTag={tag} />
          ))}
        </section>

        {/* Vide */}
        {filtered.length === 0 && (
          <p className="text-center text-sm text-gray-500 mt-10">Aucun article ne correspond à votre recherche.</p>
        )}

        {/* Pied */}
        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>
            Une idée d’article ? <Link className="underline" href="/contact">Écrivez-nous</Link>
          </p>
        </footer>
      </main>
    </div>
  )
}

function ArticleCard({ post, onPickTag, activeTag }) {
  const img = IMAGE_BY_POST[post.id]
  return (
    <article className="bg-white rounded-xl border shadow-sm overflow-hidden flex flex-col">
      {/* Vignette */}
      <div className="h-32">
        {img ? (
          <img src={img} alt={`Illustration : ${post.title}`} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-white via-[#ffefef] to-white" />
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="px-2 py-0.5 rounded-full bg-[#ffefef] text-[#9D4D5D]">{post.category}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </div>
        <h3 className="font-semibold mt-2">{post.title}</h3>
        <p className="text-sm text-gray-600 mt-1 flex-1">{post.excerpt}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(post.tags || []).map((t) => (
            <TagPill key={t} label={t} active={activeTag === t} onClick={() => onPickTag(t)} />
          ))}
        </div>
        <Link
          href={post.href}
          className="mt-4 inline-flex items-center gap-2 text-sm px-3 py-2 rounded-md bg-[#ffcdcd] text-[#9D4D5D] hover:opacity-90"
        >
          Lire l’article <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  )
}

function TagPill({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-[11px] px-2.5 py-1 rounded-full border ${
        active ? 'bg-[#9D4D5D] text-white border-[#9D4D5D]' : 'bg-white hover:bg-gray-50'
      }`}
      title={`Filtrer par : ${label}`}
    >
      #{label}
    </button>
  )
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return iso
  }
}
