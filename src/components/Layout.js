import Head from 'next/head'
import Image from 'next/image'
import SocialIcons from './Components/SocialIcons'

export default function Layout({ children }) {
  return (
    <div>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/png" href="/favicon.png" />
      </Head>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="hero">
        <nav className="topnav container" aria-label="Main">
          <a href="#release">Release</a>
          <a href="#live">Live</a>
          <a href="#tracks">Tracks</a>
          <a href="#bio">Bio</a>
          <a href="#videos">Videos</a>
          <a href="#contact">Connect</a>
        </nav>
        <div className="container hero-inner">
          <Image width={3000} height={600} src="/assets/logo.png" alt="SHALYO" className="logo" priority sizes="(max-width: 720px) 90vw, 640px" />
          <h1 className="visually-hidden">SHALYO - Psytrance Artist</h1>
          <p className="tag">Psytrance producer and live DJ</p>
          <p className="hero-sub">New single <strong>Melting Point</strong> out 22.01.2027 - listen now on Bandcamp.</p>
          <div className="cta-row cta-center">
            <a className="btn btn-primary" href="https://shalyo.bandcamp.com/track/melting-point" target="_blank" rel="noopener noreferrer">Listen to Melting Point</a>
            <a className="btn btn-ghost" href="https://soundcloud.com/shalyo-music" target="_blank" rel="noopener noreferrer">Listen on SoundCloud</a>
            <a className="btn btn-ghost" href="mailto:contact@shalyo.com?subject=Booking%20SHALYO">Book SHALYO</a>
          </div>
          <div className="hero-social"><SocialIcons /></div>
        </div>
      </header>
      <main id="main" className="container">{children}</main>
      <footer className="footer">
        <div className="container">
          <p>SHALYO - psytrance producer and live DJ</p>
          <p className="muted">Booking: <a href="mailto:contact@shalyo.com">contact@shalyo.com</a>{' - '}<a href="https://www.instagram.com/shalyo_music" target="_blank" rel="noopener noreferrer">@shalyo_music</a></p>
          <p className="muted">(c) {new Date().getFullYear()} SHALYO - All Rights Reserved</p>
        </div>
      </footer>
    </div>
  )
}
