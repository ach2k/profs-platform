'use client'

import Link from 'next/link'
import Navbar2 from '@/components/Navbar'
import HomeBar from '@/components/HomeBar'
import Unitbar from '@/components/Unitbar'

export default function AtelierCuisinePage() {
  const dateISO = '2025-03-02'

  return (
    <div className="bg-[#fafafa] min-h-screen">
      <Navbar2 />
      <HomeBar />
      <Unitbar />

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Fil d’Ariane */}
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:underline">Accueil</Link>
          <span className="mx-2">/</span>
          <Link href="/blog" className="hover:underline">Blog</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-700">Atelier de cuisine</span>
        </nav>

        {/* En-tête */}
        <header className="bg-white border rounded-2xl shadow-sm overflow-hidden">
          <div className="md:grid md:grid-cols-5">
            {/* Visuel – hauteur volontairement contenue */}
            <div className="md:col-span-2 h-56">
              <img
                src="/toast.png"
                alt="Sandwichs grillés : illustration de l’atelier cuisine"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Texte */}
            <div className="md:col-span-3 p-6">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="px-2 py-0.5 rounded-full bg-[#ffefef] text-[#9D4D5D]">Ateliers</span>
                <time dateTime={dateISO}>{formatDate(dateISO)}</time>
              </div>
              <h1 className="text-2xl font-bold mt-1 text-[#1f2937]">Atelier de cuisine : crêpes & nasi goreng</h1>
              <p className="text-gray-700 mt-2">
                Retour en images et en activités sur notre atelier franco–indonésien.
                Peser, mélanger, goûter… et surtout <b>échanger en français</b> !
              </p>
              <div className="mt-3 flex gap-2 flex-wrap">
                <TagPill>#cuisine</TagPill>
                <TagPill>#culture</TagPill>
                <TagPill>#A1-A2</TagPill>
              </div>
            </div>
          </div>
        </header>

        {/* Contenu */}
        <article className="mt-8 space-y-8">
          {/* Objectifs */}
          <section className="bg-white border rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Objectifs pédagogiques</h2>
            <ul className="list-disc pl-5 mt-3 text-gray-700 space-y-2">
              <li>Comprendre et <b>suivre une recette</b> simple (A1–A2).</li>
              <li>Réviser les <b>quantités</b> : grammes, litres, cuillères, pièces.</li>
              <li>Employer les <b>verbes d’action</b> : couper, mélanger, verser, chauffer, goûter.</li>
              <li>Interagir poliment : demander, proposer, remercier, féliciter.</li>
              <li>Découvrir et comparer des <b>habitudes culinaires</b> (France / Indonésie).</li>
            </ul>
          </section>

          {/* Déroulé */}
          <section className="bg-white border rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Déroulé de l’atelier</h2>
            <ol className="list-decimal pl-5 mt-3 text-gray-700 space-y-3">
              <li><b>Mise en route</b> (5’)&nbsp;: rappel du vocabulaire et des consignes de sécurité.</li>
              <li><b>Lecture de la recette</b> (10’)&nbsp;: on surligne les verbes et les quantités.</li>
              <li><b>Préparation</b> (25’)&nbsp;: par groupes, chacun réalise une étape en parlant français.</li>
              <li><b>Dégustation</b> (10’)&nbsp;: on décrit le goût, on dit ce qu’on aime / n’aime pas.</li>
              <li><b>Trace écrite</b> (10’)&nbsp;: chaque groupe complète sa fiche « Je sais faire ».</li>
            </ol>
          </section>

          {/* Recettes */}
          <section className="bg-white border rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Les recettes de l’atelier</h2>

            <div className="mt-4 grid md:grid-cols-2 gap-6">
              {/* Crêpes */}
              <div className="rounded-xl border p-4">
                <h3 className="font-semibold">Crêpes (4–6 personnes)</h3>
                <ul className="list-disc pl-5 mt-2 text-gray-700">
                  <li>250 g de farine, 3 œufs, 1 c. s. de sucre</li>
                  <li>500 ml de lait, 1 pincée de sel, 1 c. s. d’huile</li>
                </ul>
                <ol className="list-decimal pl-5 mt-3 text-gray-700 space-y-1">
                  <li>Mets la farine dans un bol, ajoute le sel et le sucre.</li>
                  <li>Ajoute les œufs puis le lait <i>petit à petit</i>. Mélange bien.</li>
                  <li>Huile la poêle. Verse une louche de pâte. Retourne la crêpe.</li>
                </ol>
              </div>

              {/* Nasi goreng */}
              <div className="rounded-xl border p-4">
                <h3 className="font-semibold">Nasi goreng (simple)</h3>
                <ul className="list-disc pl-5 mt-2 text-gray-700">
                  <li>2 bols de riz cuit (froid), 2 œufs, 1 carotte</li>
                  <li>2 c. s. de sauce soja douce, 1 gousse d’ail, huile</li>
                </ul>
                <ol className="list-decimal pl-5 mt-3 text-gray-700 space-y-1">
                  <li>Coupe la carotte en petits dés, hache l’ail.</li>
                  <li>Fais revenir l’ail. Ajoute la carotte, puis le riz.</li>
                  <li>Fais un puits, casse les œufs, mélange. Ajoute la sauce, goûte.</li>
                </ol>
              </div>
            </div>

            {/* Ressources */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/docs/fiche-recette-atelier.pdf"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-[#ffcdcd] text-[#9D4D5D] border hover:opacity-90"
              >
                Fiche recette (PDF)
              </a>
              <a
                href="/docs/cartes-vocabulaire-cuisine.pdf"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-white text-[#9D4D5D] border hover:bg-gray-50"
              >
                Cartes vocabulaire (PDF)
              </a>
            </div>
          </section>

          {/* Lexique */}
          <section className="bg-white border rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Petit lexique</h2>
            <div className="grid sm:grid-cols-2 gap-4 mt-3 text-gray-700">
              <ul className="space-y-1">
                <li><b>une cuillère (à soupe / à café)</b></li>
                <li><b>une pincée</b>, <b>une louche</b>, <b>une poêle</b></li>
                <li><b>une tranche</b>, <b>un morceau</b>, <b>une part</b></li>
              </ul>
              <ul className="space-y-1">
                <li><b>couper</b>, <b>mélanger</b>, <b>verser</b>, <b>chauffer</b>, <b>goûter</b></li>
                <li><b>salé</b>, <b>sucré</b>, <b>épicé</b>, <b>croquant</b>, <b>fondant</b></li>
              </ul>
            </div>
          </section>

          {/* Remerciements */}
          <section className="bg-white border rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Merci !</h2>
            <p className="text-gray-700 mt-2">
              Merci aux parents accompagnateurs et aux élèves pour leur enthousiasme.
              Vous avez des photos ou une idée de prochaine recette ?{" "}
              <Link href="/contact" className="underline text-[#9D4D5D]">Écrivez-nous</Link> !
            </p>
          </section>
        </article>

        {/* Retour */}
        <div className="mt-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-md bg-white border hover:bg-gray-50"
          >
            ← Retour au blog
          </Link>
        </div>
      </main>
    </div>
  )
}

function TagPill({ children }) {
  return (
    <span className="text-[11px] px-2.5 py-1 rounded-full border bg-white">
      {children}
    </span>
  )
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })
  } catch {
    return iso
  }
}
