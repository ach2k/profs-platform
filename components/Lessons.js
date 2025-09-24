import Link from 'next/link';
import '../styles/homelayout.css';

const UNITS = [
  { unit: '1', level: 'A1', desc: 'Comprendre et utiliser des expressions très fréquentes, se présenter, poser et répondre à des questions simples.' },
  { unit: '2', level: 'A2', desc: 'Produire des phrases simples sur des sujets familiers, décrire son environnement et échanger des informations courantes.' },
  { unit: '3', level: 'B1', desc: 'Comprendre les points essentiels d’un discours clair, être autonome dans les situations de la vie quotidienne, raconter et justifier brièvement.' },
  { unit: '4', level: 'B2', desc: 'Comprendre l’essentiel de sujets concrets et abstraits (y compris techniques), communiquer avec aisance et argumenter en présentant avantages et inconvénients.' },
  { unit: '5', level: 'C1', desc: 'Comprendre des textes longs et exigeants, saisir l’implicite, s’exprimer couramment et structurer un discours clair et détaillé.' },
  { unit: '6', level: 'C2', desc: 'Comprendre presque tout sans effort, synthétiser des sources variées et s’exprimer avec une très grande précision.' },
];

export default function Lessons() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      {/* HERO */}
      <section className="lesson-hero">
        <div>
          <h1 className="lesson-hero__title">Les unités par niveau du CECRL</h1>
          <p className="lesson-hero__subtitle">
            Chaque unité correspond à un niveau du CECRL et propose un parcours
            clair avec des objectifs mesurables. Choisissez le niveau adéquat pour
            accéder aux leçons et activités.
          </p>
        </div>
      </section>
<br/>
      {/* LISTE */}
      <div className="lesson-list">
        {UNITS.map(({ unit, level, desc }) => (
          <LessonCard key={unit} unit={unit} level={level} description={desc} />
        ))}
      </div>

      <p className="lesson-note">
        Astuce : si un contenu n’est pas encore publié, la carte s’affichera en
        “Bientôt disponible”.S
      </p>
    </div>
  );
}

function LessonCard({ unit, level, description, disabled }) {
  const isDisabled = Boolean(disabled);

  const inner = (
    <>
      <div className="lesson-card__header">
        <span className="lesson-badge">Niveau {level}</span>
        <h2 className="lesson-card__title">Unité {unit}</h2>
      </div>
      <p className="lesson-card__desc">{description}</p>
      <div className="lesson-card__cta">
        <span className="lesson-linktext">
          {isDisabled ? 'Bientôt disponible' : 'Voir le programme'}
        </span>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" className="lesson-arrow">
          <path d="M13.172 12 7.05 5.879l1.414-1.415L16 12l-7.536 7.536-1.414-1.415z" />
        </svg>
      </div>
    </>
  );

  return (
    <div className={`lesson-card ${isDisabled ? 'lesson-card--disabled' : ''}`}>
      {isDisabled ? (
        <div className="lesson-link">{inner}</div>
      ) : (
        <Link href={`/french-lessons/unit-${unit}`} className="lesson-link">
          {inner}
        </Link>
      )}
    </div>
  );
}
