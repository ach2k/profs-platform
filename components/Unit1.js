import React from 'react';
import '../styles/homelayout.css';
import Link from 'next/link';
import Image from 'next/image';

export default function Unit1() {
  return (
    <div className="mx-auto max-w-5xl px-2 md:px-6 lg:px-8 pb-4 sidebar-introduction">

      {/* Bandeau d’intro */}
      <div className="flex gap-4 items-center pb-6 flex-col md:flex-row md:items-center bg-[#ffcdcd] mb-4 p-4 rounded">
        <div className="hidden md:block">
          <Image src="/gazelleprof.png" alt="illustration unité 1" loading="lazy" height={200} width={300} className="rounded-full border-2 border-[white] object-cover"/>
        </div>
        <div className="hert">
          <p>
            <strong>Présentation de l’unité 1
</strong> <br /><br />
            Cette unité inaugure le niveau A1 du CECRL
             et propose une progression adaptée aux tout premiers
              apprentissages du français. Les activités visent à 
              construire les bases indispensables pour communiquer dans des situations simples et familières.
<br /><br />
L’accent est mis sur l’acquisition d’un vocabulaire concret et utile,
 sur la structuration de phrases élémentaires, ainsi que sur la mise en 
 pratique par le biais d’exercices courts et variés. Chaque leçon se concentre sur un objectif linguistique précis, 
 de façon à guider pas à pas l’apprenant dans la découverte de la langue.
<br /><br />
Au fil des cinq leçons, l’apprenant apprend à se présenter, à interagir 
avec les autres, à parler de sa famille et de son environnement immédiat. 
Cette progression constitue un socle solide pour développer la confiance et l’autonomie dès les premiers contacts avec le français.
          </p>
        </div>
      </div>

      {/* Leçons */}
      <div>

        {/* Leçon 1 */}
        <div className="lesson-block">
          <Link href="/french-lessons/unit-1/lesson-1">
            <div className="mini-lesson-block items-center rounded">
              <Image src="/chatt.png" alt="illustration leçon 1" loading="lazy" height={200} width={100} />
              Leçon 1 <br /> Moi
            </div>
          </Link>
          <span style={{ color: '#9D4D5D' }}>Leçon 1 :</span> Se présenter, épeler son prénom, dire son âge, sa nationalité et compter jusqu’à 20.
        </div>

        {/* Leçon 2 */}
        <div className="lesson-block"><Link href="/french-lessons/unit-1/lesson-2">
          <div className="mini-lesson-block items-center rounded"><Image src="/grenouille.png" alt="illustration leçon 1" loading="lazy" height={200} width={100} /> 
          Leçon 2&nbsp;: <br /> Toi et moi </div></Link>
          
          <span style={{ color: '#9D4D5D' }}>Leçon 2 : </span> 
          Saluer, demander «&nbsp;comment ça va&nbsp;», poser et répondre à des questions simples (nom, origine, nationalité).
        </div>

        {/* Leçon 3 */}
        <div className="lesson-block"><Link href="/french-lessons/unit-1/lesson-3">
          <div className="mini-lesson-block items-center rounded"><Image src="/singe.png" alt="illustration leçon 1" loading="lazy" height={200} width={100} />Leçon 3&nbsp;: Ma famille et moi</div></Link>
          <span style={{ color: '#9D4D5D' }}>Leçon 3 : </span>
          Vocabulaire de la famille, parler de ses proches avec «&nbsp;c’est&nbsp;», «&nbsp;il/elle s’appelle&nbsp;» et utiliser les pronoms possessifs.
        </div>

        {/* Leçon 4 */}
        <div className="lesson-block"><Link href="/french-lessons/unit-1/lesson-4">
          <div className="mini-lesson-block items-center rounded"><Image src="/elephant.png" alt="illustration leçon 1" loading="lazy" height={200} width={100} />Leçon 4&nbsp;: Chez moi</div></Link>
          <span style={{ color: '#9D4D5D' }}>Leçon 4 : </span>
          Décrire son logement, nommer les pièces principales et exprimer «&nbsp;j’habite à&nbsp;…&nbsp;».
        </div>

        {/* Leçon 5 */}
        <div className="lesson-block last-lesson-block items-center rounded"><Link href="/french-lessons/unit-1/lesson-5">
          <div className="mini-lesson-block items-center rounded"><Image src="/hibou.png" alt="illustration leçon 1" loading="lazy" height={200} width={100} />Leçon 5&nbsp;: La nourriture et moi</div></Link>
          <span style={{ color: '#9D4D5D' }}>Leçon 5 : </span>
          Découvrir le vocabulaire de base lié à la nourriture.
        </div>
 {/* <div className="lesson-block last-lesson-block items-center rounded"><Link href="/french-lessons/unit-1/lesson-5">
          <div className="mini-lesson-block items-center rounded"><Image src="/hibou.png" alt="illustration leçon 1" loading="lazy" height={200} width={100} />Leçon 5&nbsp;: Mes objets et moi</div></Link>
          <span style={{ color: '#9D4D5D' }}>Leçon 5 : </span>
          Découvrir le vocabulaire de base des objets (livre, stylo, téléphone), utiliser «&nbsp;c’est&nbsp;» / «&nbsp;ce n’est pas&nbsp;».
        </div> */}
      </div>
    </div>
  );
}
