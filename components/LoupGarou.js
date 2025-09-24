// pages/jeux/loup-garou.js
'use client'

import { useState } from 'react'
import Link from 'next/link'

const ROLES = [
  {
    id: 'loup',
    nom: 'Loup-Garou ×4',
    equipe: 'loups',
    resume:
      "Chaque nuit, les loups se réveillent et éliminent une personne d'un commun accord.",
    tips: "En journée, rester calmes. Poser des questions simples pour détourner l’attention."
  },
  {
    id: 'villageois',
    nom: 'Villageois ×4',
    equipe: 'village',
    resume:
      "Pas de pouvoir la nuit. En journée, discuter, déduire et voter pour éliminer un suspect.",
    tips: "Demander : « Pourquoi ? », « As-tu une preuve ? »"
  },
  {
    id: 'garde',
    nom: 'Garde',
    equipe: 'village',
    resume:
      "Chaque nuit, protège 1 joueur. Un joueur protégé ne peut pas être éliminé par les loups.",
    tips: "Ne pas protéger la même personne deux nuits de suite."
  },
  {
    id: 'docteur',
    nom: 'Docteur',
    equipe: 'village',
    resume:
      "Chaque nuit, peut soigner 1 joueur attaqué par les loups. 1 soin par nuit, pas deux nuits de suite sur la même personne.",
    tips: "Soigner tôt pour garder des joueurs en vie."
  },
  {
    id: 'tricheur',
    nom: 'Tricheur',
    equipe: 'village',
    resume:
      "Chaque nuit, regarde la carte d’un voisin (à gauche ou à droite).",
    tips: "Donner des indices en journée sans dire un nom trop tôt."
  },
  {
    id: 'chasseur',
    nom: 'Chasseur',
    equipe: 'village',
    resume:
      "S’il meurt (nuit ou vote), il tire immédiatement sur un joueur qui meurt aussi.",
    tips: "Avoir 1 ou 2 suspects en tête à tout moment."
  },
  {
    id: 'joker',
    nom: 'Joker',
    equipe: 'solo',
    resume:
      "Veut être éliminé par le **premier vote de jour**. S’il est voté ce premier jour, il gagne seul.",
    tips: "Paraître un peu suspect… sans trop exagérer."
  },
]

const NIGHT_ORDER = [
  'Tout le monde ferme les yeux.',
  'Garde : protège une personne (pas la même que la nuit précédente).',
  'Tricheur : regarde la carte d’un voisin (gauche OU droite).',
  'Loups-Garous : choisissez une cible.',
  'Docteur : peut soigner la cible des loups.',
  'Tout le monde dort… puis se réveille.',
]

const WIN_RULES = [
  'Les Loups-Garous gagnent quand ils sont au moins aussi nombreux que les autres.',
  'Le Village gagne quand tous les loups sont éliminés.',
  'Le Joker gagne seul s’il est éliminé au premier vote de jour.',
  'Le Chasseur, s’il meurt, élimine immédiatement un joueur.',
]

export default function LoupGarou() {
  const [step, setStep] = useState(0)
  const [showRoles, setShowRoles] = useState(true)

  const composition = [
    '4 Loups-Garous',
    '4 Villageois',
    '1 Garde',
    '1 Docteur',
    '1 Tricheur',
    '1 Chasseur',
    '1 Joker',
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* En-tête */}
      <header className="mb-6">
        <div className="inline-flex items-center gap-2 text-xs font-medium px-2.5 py-1 rounded-full bg-pink-50 text-pink-700 border border-pink-200">
          Jeu de rôles · Adapté Indonésie
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#9D4D5D]">
          Loup-Garou — version classe
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Rôles simplifiés, phases guidées au vidéoprojecteur. Aucun smartphone. Le Maître du jeu (enseignant)
          lit les consignes et gère les yeux fermés/ouverts.
        </p>
      </header>

      {/* A1 — Règles simplifiées pour les élèves */}
      <section className="mb-6 bg-gray-50 border rounded-xl p-5">
        <h2 className="text-lg font-semibold">📘 Règles</h2>
        <ul className="list-disc list-inside text-sm mt-2 space-y-1">
          <li>Il y a des <b>Loups-Garous</b> et des <b>Villageois</b>. Chaque joueur a une <b>carte</b> (rôle).</li>
          <li>La nuit : tout le monde <b>ferme les yeux</b>. Certains rôles agissent.</li>
          <li>Le matin : tout le monde <b>parle</b>, pose des questions et <b>vote</b>.</li>
          <li>Objectif du village : <b>trouver les loups</b>. Objectif des loups : <b>tromper le village</b>.</li>
          <li>Parlez avec des phrases courtes : « Je pense que… », « Pourquoi ? », « As-tu une preuve ? »</li>
        </ul>
      </section>

      {/* Vocabulaire utile (définitions en phrases simples) */}
      <section className="mb-6 bg-white border rounded-xl shadow-sm p-5">
        <h2 className="text-lg font-semibold">🗣️ Vocabulaire utile</h2>
        <div className="grid sm:grid-cols-2 gap-3 mt-3">
          <div className="bg-gray-50 rounded p-3 text-sm">
            <p><b>un rôle</b> : une fonction dans le jeu (ex. loup, garde).</p>
            <p><b>la nuit</b> : on ferme les yeux, les rôles agissent.</p>
            <p><b>le jour</b> : on parle, on vote.</p>
            <p><b>voter</b> : choisir une personne avec la main.</p>
            <p><b>protéger</b> : empêcher une élimination.</p>
            <p><b>soigner</b> : sauver une personne attaquée.</p>
          </div>
          <div className="bg-gray-50 rounded p-3 text-sm">
            <p><b>un voisin</b> : joueur à ta gauche ou à ta droite.</p>
            <p><b>une équipe</b> : les joueurs qui gagnent ensemble.</p>
            <p><b>le Maître du jeu (MJ)</b> : l’enseignant qui guide.</p>
            <p><b>éliminer</b> : sortir du jeu.</p>
            <p><b>une preuve</b> : une raison claire pour accuser.</p>
            <p><b>un suspect</b> : une personne peut-être loup.</p>
          </div>
        </div>

        <div className="mt-4">
          <h3 className="font-semibold mb-1">Phrases utiles (A1)</h3>
          <ul className="list-disc list-inside text-sm space-y-1">
            <li>« Je suis <b>villageois</b>. »</li>
            <li>« Je pense que <b>…</b> est loup. »</li>
            <li>« Pourquoi ? » / « As-tu une preuve ? »</li>
            <li>« Je vote pour <b>…</b>. »</li>
            <li>(Garde) « Je protège <b>…</b>. » — (Docteur) « Je soigne <b>…</b>. »</li>
          </ul>
        </div>
      </section>

      {/* Mode d'emploi enseignant */}
      <section className="mb-6 bg-[#fff7f7] border border-pink-200 rounded-xl p-5">
        <h2 className="text-lg font-semibold text-[#9D4D5D]">🧑‍🏫 Mode d’emploi enseignant</h2>
        <ol className="list-decimal list-inside text-sm mt-2 space-y-2">
          <li><b>Préparer</b> 12 cartes (voir composition ci-dessous). Mélanger.</li>
          <li><b>Installer</b> les élèves en cercle. Expliquer rapidement les rôles en mots simples (section « Rôles »).</li>
          <li><b>Distribuer</b> 1 carte face cachée à chaque élève. Dire : « Regardez votre carte en secret. »</li>
          <li><b>Tester</b> « yeux fermés / ouverts ». Puis lancer la <b>nuit 1</b> en lisant le contrôleur de phases.</li>
          <li><b>Jour</b> : annoncer les victimes (s’il y en a). Laisser 5–8 minutes de discussion guidée. Puis <b>vote</b>.</li>
          <li><b>Spécificités</b> :
            <ul className="list-disc list-inside ml-5">
              <li><b>Joker</b> gagne seul s’il est voté au <b>premier jour</b>.</li>
              <li><b>Chasseur</b> tire immédiatement s’il meurt (nuit ou vote).</li>
              <li><b>Garde</b> ne protège pas la même personne 2 nuits de suite.</li>
              <li><b>Docteur</b> : 1 soin maximum par nuit, pas deux fois de suite sur la même personne.</li>
              <li><b>Tricheur</b> ne regarde que la carte d’un <b>voisin</b>.</li>
            </ul>
          </li>
          <li><b>Alternance</b> : nuit → jour → vote → nuit… jusqu’à une <b>condition de victoire</b>.</li>
          <li>Encourager les phrases A1 (« Je pense que… », « Pourquoi ? ») et <b>interdire</b> les indices non verbaux.</li>
        </ol>
      </section>

      {/* Composition */}
      <section className="mb-6 bg-white border rounded-xl shadow-sm p-5">
        <h2 className="text-lg font-semibold">👥 Composition (12 joueurs)</h2>
        <p className="text-sm text-gray-600 mb-3">Répartir les cartes en secret.</p>
        <ul className="grid sm:grid-cols-2 gap-y-1 text-sm">
          {composition.map(c => (
            <li key={c}>• {c}</li>
          ))}
        </ul>
      </section>

      {/* Rôles */}
      <section className="mb-6 bg-gray-50 border rounded-xl p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">🧩 Rôles & pouvoirs</h2>
          <button
            onClick={() => setShowRoles(v => !v)}
            className="text-xs px-3 py-1.5 rounded bg-gray-200 hover:bg-gray-300"
          >
            {showRoles ? 'Masquer' : 'Afficher'}
          </button>
        </div>

        {showRoles && (
          <div className="mt-4 grid md:grid-cols-2 gap-3">
            {ROLES.map(r => (
              <article key={r.id} className="bg-white border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{r.nom}</h3>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full capitalize ${
                      r.equipe === 'village'
                        ? 'bg-green-50 border text-green-700'
                        : r.equipe === 'loups'
                        ? 'bg-red-50 border text-red-700'
                        : 'bg-yellow-50 border text-yellow-800'
                    }`}
                  >
                    {r.equipe}
                  </span>
                </div>
                <p className="text-sm mt-1">{r.resume}</p>
                {r.tips && <p className="text-xs text-gray-500 mt-2">Astuce : {r.tips}</p>}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Contrôleur de phases */}
      <section className="mb-6 bg-white border rounded-xl shadow-sm p-5">
        <h2 className="text-lg font-semibold">🎬 Phases de la nuit</h2>
        <p className="text-xs text-gray-600 mb-3">
          Utilise « Suivant / Précédent ». Lis la ligne affichée pendant que les élèves gardent les yeux fermés.
        </p>

        <div className="rounded-lg border bg-gray-50 p-4">
          <p className="text-center text-base md:text-lg font-medium">{NIGHT_ORDER[step]}</p>
        </div>

        <div className="mt-3 flex items-center justify-center gap-2">
          <button
            onClick={() => setStep(s => Math.max(0, s - 1))}
            className="px-3 py-1.5 text-sm rounded bg-gray-200 hover:bg-gray-300"
          >
            ← Précédent
          </button>
          <span className="text-xs text-gray-500">
            Étape {step + 1} / {NIGHT_ORDER.length}
          </span>
          <button
            onClick={() => setStep(s => Math.min(NIGHT_ORDER.length - 1, s + 1))}
            className="px-3 py-1.5 text-sm rounded bg-[#9D4D5D] text-white hover:opacity-95"
          >
            Suivant →
          </button>
        </div>
      </section>

      {/* Règles de jour & vote */}
      <section className="mb-6 bg-gray-50 border rounded-xl p-5">
        <h2 className="text-lg font-semibold">🌞 Journée & vote</h2>
        <ul className="list-disc list-inside text-sm mt-2 space-y-1">
          <li>Le Maître du Jeu annonce les victimes de la nuit (ou « personne n’est morte » si protégé/soigné).</li>
          <li>Discussion 5–8 minutes. Phrases courtes, questions simples.</li>
          <li>Vote à main levée. La personne avec le plus de voix sort du jeu.</li>
          <li>Si le Chasseur meurt, il choisit immédiatement une personne qui meurt aussi.</li>
          <li>Si le Joker est voté au <b>premier jour</b> : il gagne seul, la partie peut s’arrêter là.</li>
        </ul>
      </section>

      {/* Conditions de victoire */}
      <section className="mb-8 bg-white border rounded-xl shadow-sm p-5">
        <h2 className="text-lg font-semibold">🏁 Fin de partie</h2>
        <ul className="list-disc list-inside text-sm mt-2 space-y-1">
          {WIN_RULES.map(r => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </section>

      {/* Navigation */}
      <div className="mt-8 flex justify-center">
        <Link
          href="/jeux"
          className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded bg-gray-200 text-gray-700 hover:bg-gray-300"
        >
          ← Retour aux jeux
        </Link>
      </div>
    </div>
  )
}
