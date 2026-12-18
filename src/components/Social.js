import SocialIcons from './Components/SocialIcons'

const links = {
  instagram: 'https://www.instagram.com/shalyo_music',
  facebook: 'https://www.facebook.com/ShalyoMusic',
  tiktok: 'https://www.tiktok.com/@shalyo_sound',
  soundcloud: 'https://soundcloud.com/shalyo-music',
  spotify: 'https://open.spotify.com/artist/5unBdfInHHWSnECaXfVuJL?si=3qma8bvbTDKtNEuiwNvSLw',
  appleMusic: 'https://music.apple.com/us/artist/shalyo/6782250537',
  youtube: 'https://www.youtube.com/@Shalyo-music?sub_confirmation=1',
  bandcamp: 'https://shalyo.bandcamp.com/',
  email: 'mailto:contact@shalyo.com',
}

export default function Social() {
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <p className="eyebrow">Connect</p>
      <h2 id="contact-heading">Follow and book SHALYO</h2>
      <p className="muted">Follow and stream SHALYO on your favorite platforms. For bookings, email <a href="mailto:contact@shalyo.com">contact@shalyo.com</a> or message <a href="https://www.instagram.com/shalyo_music" target="_blank" rel="noopener noreferrer">@shalyo_music</a> on Instagram.</p>
      <SocialIcons links={links} />
      <div className="follow-grid">
        <a className="follow-btn follow-spotify" href={links.spotify} target="_blank" rel="noopener noreferrer">Follow on Spotify</a>
        <a className="follow-btn follow-soundcloud" href={links.soundcloud} target="_blank" rel="noopener noreferrer">Follow on SoundCloud</a>
        <a className="follow-btn follow-instagram" href={links.instagram} target="_blank" rel="noopener noreferrer">Follow on Instagram</a>
        <a className="follow-btn follow-facebook" href={links.facebook} target="_blank" rel="noopener noreferrer">Follow on Facebook</a>
        <a className="follow-btn follow-youtube" href={links.youtube} target="_blank" rel="noopener noreferrer">Subscribe on YouTube</a>
        <a className="follow-btn follow-tiktok" href={links.tiktok} target="_blank" rel="noopener noreferrer">Follow on TikTok</a>
        <a className="follow-btn follow-apple" href={links.appleMusic} target="_blank" rel="noopener noreferrer">Listen on Apple Music</a>
        <a className="follow-btn follow-bandcamp" href={links.bandcamp} target="_blank" rel="noopener noreferrer">Follow on Bandcamp</a>
      </div>
      <div className="cta-row cta-center">
        <a className="btn btn-primary" href="mailto:contact@shalyo.com?subject=Booking%20SHALYO">Book SHALYO</a>
        <a className="btn btn-ghost" href="https://too.fm/shalyo-melting-point" target="_blank" rel="noopener noreferrer">Pre-save Melting Point</a>
      </div>
    </section>
  )
}
