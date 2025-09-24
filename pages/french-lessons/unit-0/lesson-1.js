import '../../../app/globals.css';
import '../../../styles/homelayout.css';
import Navbar2 from '@/components/Navbar';
import HomeBar from '@/components/HomeBar';
import Unitbar from '@/components/Unitbar';
import Image from 'next/image';
import Link from 'next/link';
import { FaPlayCircle, FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import { useState } from 'react';

export default function Lesson1() {
  const [listenAlphabet, setListenAlphabet] = useState(false);
  const wordsWithAudio = [
  { word: 'associer', audioSrc: '/sounds/q.mp3', imageSrc: '/to-associate.JPG', translation: 'To associate' },
  { word: 'apprendre', audioSrc: '/sounds/q.mp3', imageSrc: '/learn.JPG', translation: 'To learn' },
  { word: 'ami', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation: 'Friend' },
  { word: 'aller', audioSrc: '/sounds/q.mp3', imageSrc: '/go.JPG', translation: "To go" },
  { word: 'bateau', audioSrc: '/sounds/q.mp3', imageSrc: '/boat.JPG', translation: "Boat" },
  { word: 'bébé', audioSrc: '/sounds/q.mp3', imageSrc: '/babyyy.JPG', translation:"Baby" },
  { word: 'bonjour', audioSrc: '/sounds/q.mp3', imageSrc: '/hello.JPG', translation:"Good morning" },
  { word: 'cirque', audioSrc: '/sounds/q.mp3', imageSrc: '/circus.JPG', translation:"Circus" },
  { word: 'classe', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo" },
  { word: 'canard', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo" },
  { word: 'chat', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo" },
  { word: 'chien', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo" },
  { word: 'chaud', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo" },
  { word: 'dauphin', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo" },
  { word: 'dense', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo" },
  { word: 'dire', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo" },
  { word: 'devoir', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo" },
  { word: 'dormir', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'exact', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'éléphant', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'clé', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'événement', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'être', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'école', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'fête', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'faute', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'famille', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'femme', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'fleur', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'faire', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'frère', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'grand', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'garçon', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'goûter', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'gramme', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'hall', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'heure', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'histoire', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'habiter', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'homme', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'insecte', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'image', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'il', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'ici', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'inventer', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'je', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'jouer', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'jardin', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'koala', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'kangourou', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'kilo', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'langue', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'lundi', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'livre', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'montagne', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'manger', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'maman', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'maison', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'orange', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'oui', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'oiseau', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'parc', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'pain', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'parler', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'petit', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'qualité', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'question', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'quoi', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'quitter', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'rouge', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'regarder', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
  { word: 'soleil', audioSrc: '/sounds/q.mp3', imageSrc: '/ooo.JPG', translation:"ooo"  },
    // Ajoutez d'autres mots avec leurs sources audio correspondantes ici
  ];

  const handlePlay = (audioSrc) => {
    const audio = new Audio(audioSrc);
    audio.play();
  };

  return (
    <div className="bg-[#fafafa]">
      <Navbar2 />
      <HomeBar />
      <Unitbar />
      <div className="max-w-5xl px-2 pb-4 mx-auto md:px-6 lg:px-8 sidebar-introduction ">
      <h1 className="mb-4 text-2xl font-bold">Leçon 1 : Moi</h1>
        <div className="py-2">
          Vocabulaire
        </div>
        <h2 className="mb-2 text-xl font-semibold">Alphabet sounds</h2>
        
        <div className="py-2">You can click on the button below to see and listen to the alphabet if you feel it&apos;s necessary.</div>
        <div className="flex justify-center">
          <button
            onClick={() => setListenAlphabet(!listenAlphabet)}
            style={{
              borderRadius: '3px',
              padding: '10px',
              backgroundColor: '#ffcdcd',
              color: '#9D4D5D',
              fontWeight: '500',
            }}
            className="toggle-button"
          >
            Toggle Alphabet
          </button>
        </div>
        {listenAlphabet && (
          <div className="py-2 audio-container">
            <div className="grid grid-cols-3 gap-4 p-4 rounded alphabetaudiosettings alphabetaudioextrasettings" style={{ border: '2px solid #ccc' }}>
            <p className='flex items-center audio-container'>A <audio className='alphabetaudioextrasettings' controls controlsList='nodownload noplaybackrate'><source src="/sounds/a.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>B  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/b.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>C  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/c.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>D  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/d.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>E  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/e.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center '>F <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/f.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>G  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/g.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>H <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/h.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>I  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/i.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>J  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/j.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>K  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/k.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>L  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/l.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>M  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/m.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>N  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/n.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>O  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/o.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>P <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/p.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>Q <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/q.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>R  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/r.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>S  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/s.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>T  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/t.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>U  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/u.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>V  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/v.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>W  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/w.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>X  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/x.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>Y  <audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate"><source src="/sounds/y.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>Z<audio className='alphabetaudioextrasettings' controls controlsList="nodownload noplaybackrate noduration noprogressbar noremoteplayback noseek"><source src="/sounds/z.mp3" type="audio/mpeg" /></audio></p>
  <p className='flex items-center'>All <audio controls controlsList="nodownload noplaybackrate"><source src="/sounds/full.mp3" type="audio/mpeg" /></audio></p>
              {/* Autres lettres de l'alphabet avec leurs sources audio */}
            </div>
          </div>
        )}

        <div className="py-2">
        For each letter of the alphabet, I&apos;ve included a selection of words that I recommend you memorize. We&apos;ll revisit these words later on, so becoming familiar with them now will be beneficial. This section serves to introduce you to some French vocabulary. If you&apos;re unable to remember all the words, don&apos;t fret; we&apos;ll review them again in the future. However, memorizing them now will enhance your learning experience.
        </div>
        <h2 className="mb-2 text-xl font-semibold">Words in alphabetical order</h2>
        <div className="py-2 audio-container">
  <div className="grid grid-cols-4 rounded md:flex-col alphabetaudioextrasettings" style={{ border: '2px solid #ccc' }}>
    {wordsWithAudio.map((item, index) => (
      <div className="flex flex-col items-center p-4 md:flex-row" key={index}>
        {/* Play button */}
        <button onClick={() => handlePlay(item.audioSrc)} className="mb-2 md:mb-0 md:mr-2">
          <FaPlayCircle />
        </button>
        {/* Image */}
        <div className="md:mr-2">
          <Image src={item.imageSrc} alt={item.word} width={50} height={50} />
        </div>
        <div>
          {/* Word */}
          <span className="flex items-center justify-center">
            {item.word.charAt(0).toUpperCase() + item.word.slice(1)}
          </span>
          {/* Translation if available */}
          {item.translation && (
            <span className="mt-1 text-sm text-gray-500">{item.translation}</span>
          )}
        </div>
      </div>
    ))}
  </div>
</div>




        <div>
          {/* I added this section so you could get familiar with some French words. Don&apos;t worry if you can&apos;t remember them, we&apos;ll get back to them later on. However, if you memorize them, it&apos;s even better! */}
          
          It&apos;s already the end of the lesson. The first Unit is going to be quite short, as it&apos;s just an introduction to the fundamentals of the French language.
        </div>
        <div className="flex justify-between mt-5">
        <Link href="../unit-0" className="px-4 py-2 font-bold text-white bg-blue-500 rounded hover:bg-blue-700"><FaArrowLeft className="inline-block" /> </Link>
            <Link href="lesson-2" className="px-4 py-2 font-bold text-white bg-blue-500 rounded hover:bg-blue-700">Next Lesson <FaArrowRight className="inline-block" /></Link>
        </div>
      </div>
    </div>
  );
}