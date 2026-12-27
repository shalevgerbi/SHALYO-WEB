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
      <div className="cta-row cta-center">
        <a className="btn btn-primary" href="mailto:contact@shalyo.com?subject=Booking%20SHALYO">Book SHALYO</a>
        <a className="btn btn-ghost" href="https://shalyo.bandcamp.com/track/melting-point" target="_blank" rel="noopener noreferrer">Melting Point on Bandcamp</a>
      </div>
    </section>
  )
}
