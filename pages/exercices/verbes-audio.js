// pages/exercices/verbes-audio.js
import dynamic from 'next/dynamic'

const VerbesAudio = dynamic(
  () => import('../../components/Verbesaudio.js'),
  { ssr: false }
)

export default function VerbesAudioPage() {
  return <VerbesAudio />
}