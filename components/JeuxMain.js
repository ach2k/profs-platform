
'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import Navbar2 from '@/components/Navbar'
import HomeBar from '@/components/HomeBar'
import Unitbar from '@/components/Unitbar'

const GAMES = [
  {
    id: 'loup-garou',
    titre: 'Loup-Garou (version classe)',
    resume:
      'Rôles simples, discussion guidée, élimination par vote. Le vidéoprojecteur affiche les phases et les rôles.',
    duree: '20–35 min',
    niveau: 'A1–A2',
    objectifs: ['interaction orale', 'déduction', 'vocabulaire'],
    materiel: ['Cartes rôle', 'Projecteur (facultatif)'],
    categorie: 'Interaction',
    href: '/jeux/loup-garou',
    status: 'live',
  },
  {
    id: 'bingo-lexical',
    titre: 'Bingo lexical (thématique)',
    resume:
      'Grilles de mots (famille, maison, nourriture). L’enseignant lit des indices, les élèves cochent.',
    duree: '10–15 min',
    niveau: 'A1',
    objectifs: ['écoute', 'lexique'],
    materiel: ['Grilles papier', 'Jetons/Crayons'],
    categorie: 'Vocabulaire',
    href: '/jeux/bingo-lexical',
    status: 'live',
  },
  {
    id: 'pictionary',
    titre: 'Pictionary coopératif',
    resume:
      'Un élève dessine, l’équipe devine en français (lexique de l’unité). Idéal en fin de séquence.',
    duree: '8–12 min',
    niveau: 'A1',
    objectifs: ['production orale', 'lexique'],
    materiel: ['Tableau', 'Marqueur'],
    categorie: 'Créatif',
    href: '/jeux/pictionary',
    status: 'soon',
  },
  {
    id: 'qui-suis-je',
    titre: 'Qui suis-je ? (post-it)',
    resume:
      'Un mot sur le front, l’élève pose des questions fermées pour deviner (oui/non).',
    duree: '10–15 min',
    niveau: 'A1–A2',
    objectifs: ['questions', 'interaction'],
    materiel: ['Post-it', 'Stylo'],
    categorie: 'Interaction',
    href: '/jeux/qui-suis-je',
    status: 'soon',
  },
  {
    id: 'phrase-mystere',
    titre: 'La phrase mystère',
    resume:
      'Remettre des étiquettes dans l’ordre (sujet/verbe/complément). Variante au tableau.',
    duree: '10–15 min',
    niveau: 'A1',
    objectifs: ['grammaire', 'ordre des mots'],
    materiel: ['Étiquettes papier', 'Tableau'],
    categorie: 'Grammaire',
    href: '/jeux/phrase-mystere',
    status: 'live',
  },
  {
    id: 'telephone',
    titre: 'Téléphone',
    resume:
      'Phrase courte chuchotée en chaîne → comparaison finale au tableau (prononciation & écoute).',
    duree: '8–10 min',
    niveau: 'A1',
    objectifs: ['prononciation', 'écoute'],
    materiel: ['—'],
    categorie: 'Phonétique',
    href: '/jeux/telephone-arabe',
    status: 'soon',
  },
]

const CATEGORIES = ['Tous', 'Interaction', 'Vocabulaire', 'Grammaire', 'Créatif', 'Phonétique']
const NIVEAUX = ['Tous', 'A1', 'A1–A2', 'A2']

export default function JeuxMain() {
  const [cat, setCat] = useState('Tous')
  const [niv, setNiv] = useState('Tous')
  const [q, setQ] = useState('')

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase()
    return GAMES.filter(g => {
      const byCat = cat === 'Tous' || g.categorie === cat
      const byNiv = niv === 'Tous' || g.niveau === niv
      const byText =
        !query ||
        g.titre.toLowerCase().includes(query) ||
        g.resume.toLowerCase().includes(query) ||
        g.objectifs.some(o => o.toLowerCase().includes(query))
      return byCat && byNiv && byText
    })
  }, [cat, niv, q])

  const aLaUne = filtered[0]

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* En-tête */}
      <header className="mb-6">
        <div className="inline-flex items-center gap-2 text-xs font-medium px-2.5 py-1 rounded-full bg-pink-50 text-pink-700 border border-pink-200">
          Jeux interactifs 🎲
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#9D4D5D]">
          Jeux pédagogiques — pour animer la classe
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Conçus pour des salles <b>sans smartphone</b> : on joue avec des <b>cartes</b>, le <b>tableau</b>, des
          <b> étiquettes</b>… et si possible un <b>vidéoprojecteur</b> pour afficher les rôles/règles.
        </p>
      </header>

      {/* Filtres & recherche */}
      <div className="flex flex-wrap gap-2 items-center mb-6">
        <div className="inline-flex rounded-lg border bg-white overflow-hidden">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3 py-1.5 text-sm ${cat === c ? 'bg-[#9D4D5D] text-white' : 'hover:bg-gray-50'}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-lg border bg-white overflow-hidden">
          {NIVEAUX.map(n => (
            <button
              key={n}
              onClick={() => setNiv(n)}
              className={`px-3 py-1.5 text-sm ${niv === n ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
              title={n === 'Tous' ? 'Tous niveaux' : n}
            >
              {n}
            </button>
          ))}
        </div>

        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Rechercher un jeu (dessin, bingo, rôles…) "
          className="border rounded px-3 py-1.5 text-sm w-[260px] bg-white"
        />
      </div>

      {/* À la une */}
{aLaUne && (
  <section className="mb-8">
    <div className="grid md:grid-cols-3 gap-4 items-stretch">
      {/* Colonne image */}
      <div className="overflow-hidden rounded-xl border border-pink-200 bg-pink-100/60 flex items-center justify-center">
        {aLaUne.id === 'loup-garou' ? (
          <img
            src="/loupgarou.png"
            alt="Illustration du jeu Loup-Garou"
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-pink-700 text-sm">À LA UNE</span>
        )}
      </div>

      {/* Contenu texte */}
      <div className="md:col-span-2 bg-white border rounded-xl shadow-sm p-5">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-gray-100">
            {aLaUne.categorie}
          </span>
          <span>•</span>
          <time dateTime="2025-03-01">nouveau</time>
        </div>
        <h2 className="text-lg font-semibold">{aLaUne.titre}</h2>
        <p className="text-sm text-gray-700 mt-1">{aLaUne.resume}</p>
        <div className="mt-3 flex flex-wrap gap-1">
          {aLaUne.objectifs.map(t => (
            <Tag key={t}>{t}</Tag>
          ))}
          <Tag># {aLaUne.niveau}</Tag>
        </div>
        <div className="mt-4">
          {aLaUne.status === 'live' ? (
            <Link
              href={aLaUne.href}
              className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded bg-[#9D4D5D] text-white hover:opacity-95"
            >
              Voir les règles →
            </Link>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded bg-gray-200 text-gray-600 cursor-not-allowed"
            >
              Bientôt
            </button>
          )}
        </div>
      </div>
    </div>
  </section>
)}


      {/* Grille des jeux */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(g => (
          <GameCard key={g.id} game={g} />
        ))}
      </section>
    </div>
  )
}

function GameCard({ game }) {
  const live = game.status === 'live'
  return (
    <article className="bg-white border rounded-xl shadow-sm p-4 flex flex-col">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold leading-snug">{game.titre}</h3>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100">{game.niveau}</span>
      </div>

      <p className="text-sm text-gray-600 mt-1 flex-1">{game.resume}</p>

      <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-gray-600">
        <div className="bg-gray-50 border rounded p-2">
          <dt className="font-medium">Durée</dt>
          <dd>{game.duree}</dd>
        </div>
        <div className="bg-gray-50 border rounded p-2">
          <dt className="font-medium">Matériel</dt>
          <dd>{Array.isArray(game.materiel) ? game.materiel.join(', ') : game.materiel}</dd>
        </div>
      </dl>

      <div className="mt-3 flex flex-wrap gap-1">
        {game.objectifs.map(t => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>

      <div className="mt-4">
        {live ? (
          <Link
            href={game.href}
            className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded bg-[#9D4D5D] text-white hover:opacity-95"
          >
            Voir les règles →
          </Link>
        ) : (
          <button
            type="button"
            disabled
            className="inline-flex items-center gap-2 text-sm px-3 py-1.5 rounded bg-gray-200 text-gray-600 cursor-not-allowed"
          >
            Bientôt
          </button>
        )}
      </div>
    </article>
  )
}

function Tag({ children }) {
  return (
    <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-50 border">{children}</span>
  )
}
