import Image from 'next/image'

export default function Home() {
  return (
    <main className="coming-soon-container">
      <div className="retro-grid"></div>
      <div className="content">
        <div className="logo-container">
          <Image 
            src="/hrlogo1.webp" 
            alt="Heavy Render Logo" 
            width={600}
            height={400}
            priority
            className="logo-image"
          />
          <div className="glow-effect"></div>
        </div>
        <p className="tagline">COMING IN LATE 2026</p>
        <div className="scan-line"></div>
      </div>
    </main>
  )
}
