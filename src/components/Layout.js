import Head from 'next/head'
import SocialIcons from './Components/SocialIcons'
import Image from 'next/image'

export default function Layout({ children }){
  return (
    <div>
      <Head>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
      </Head>

      <header className="hero">
        <div className="container">
          <Image width={400} height={400} src="/assets/logo.png" alt="SHALYO Logo" className="logo" />
          {/* <h1>SHALYO</h1> */}
          <p className="tag">Psytrance producer & DJ</p>
          <nav className="social">
            <a href="#tracks">Tracks</a>
            <a href="#bio">Bio</a>
            {/* <a href="#gigs">Gigs</a> */}
            <a href="#videos">Videos</a>
          </nav>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%'}}>
            <SocialIcons />
          </div>
        </div>
      </header>

      {children}

      <footer className="footer">
        <div className="container">© SHALYO • All Rights Reserved</div>
      </footer>
    </div>
  )
}
