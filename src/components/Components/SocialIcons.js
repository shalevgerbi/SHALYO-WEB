export default function SocialIcons({ links = {} }){
  const items = [
    { key: 'instagram', label: 'Instagram', href: links.instagram || 'https://www.instagram.com/shalyo_music', svg: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
        <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3h10z" />
        <path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zM17.5 6a1.5 1.5 0 11-.001 3.001A1.5 1.5 0 0117.5 6z" />
      </svg>
    )},
    { key: 'facebook', label: 'Facebook', href: links.facebook || 'https://www.facebook.com/ShalyoMusic', svg: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
        <path d="M22 12a10 10 0 10-11.5 9.88v-6.99H8.9v-2.89h1.6V9.41c0-1.58.94-2.45 2.38-2.45.69 0 1.41.12 1.41.12v1.55h-.79c-.78 0-1.02.48-1.02.97v1.17h1.74l-.28 2.89h-1.46v6.99A10 10 0 0022 12z" />
      </svg>
    )},
    { key: 'soundcloud', label: 'SoundCloud', href: links.soundcloud || 'https://soundcloud.com/shalyo-music', svg: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
        <path d="M6 12a4 4 0 014-4h.5a6 6 0 0110 3v1H6z" />
        <path d="M4 13h1v-2H4v2zM2 13h1v-2H2v2zM8 13h1v-2H8v2z" />
      </svg>
    )},
    { key: 'spotify', label: 'Spotify', href: links.spotify || 'https://open.spotify.com/', svg: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm4.74 14.11a.75.75 0 01-1.02.25c-2.78-1.7-6.28-2.09-10.38-1.09a.75.75 0 01-.38-1.45c4.64-1.21 8.59-.72 11.77 1.33a.75.75 0 01.25 1.02zM17.3 10.6a.75.75 0 01-1.02.25c-2.49-1.53-6.29-1.98-9.22-1.03a.75.75 0 01-.38-1.45c3.35-0.88 7.66-0.36 10.6 1.2a.75.75 0 01.02 1.03z" />
      </svg>
    )},
    { key: 'youtube', label: 'YouTube', href: links.youtube || 'https://www.youtube.com/', svg: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
        <path d="M10 15l5-3-5-3v6z" />
        <path d="M21.8 8s-.2-1.4-.8-2c-.8-.8-1.7-.8-2.1-.9C15.6 5 12 5 12 5h-.1s-3.6 0-6.9.1c-.4 0-1.3.1-2.1.9-.6.6-.8 2-.8 2S2 9.8 2 11.6v.8C2 14.2 2 15 2 15s.2 1.4.8 2c.8.8 1.8.8 2.3.9 1.6.2 6.8.3 6.8.3s3.6 0 6.9-.1c.4 0 1.3-.1 2.1-.9.6-.6.8-2 .8-2s.1-.8.1-1.6v-.8c0-1.8-.1-2.6-.1-2.6z" />
      </svg>
    )},
    { key: 'bandcamp', label: 'Bandcamp', href: links.bandcamp || 'https://shalyo.bandcamp.com/', svg: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
        <path d="M3 12v6h18v-6H3zm0-2h18V6H3v4z" />
      </svg>
    )},
    { key: 'email', label: 'Email', href: links.email || 'mailto:contact@shalyo.com', svg: (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
        <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    )},
  ]

  return (
    <div className="social-icons">
      {items.map(item => (
        <a key={item.key} className="icon-button" href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label}>
          <span className="icon-svg" aria-hidden>{item.svg}</span>
          <span className="sr-only">{item.label}</span>
        </a>
      ))}
    </div>
  )
}
