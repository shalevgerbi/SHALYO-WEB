import SocialIcons from './Components/SocialIcons'

export default function Social(){
  const links = {
    instagram: 'https://www.instagram.com/shalyo_music',
    facebook: 'https://www.facebook.com/ShalyoMusic',
    soundcloud: 'https://soundcloud.com/shalyo-music',
    spotify: 'https://open.spotify.com/artist/5unBdfInHHWSnECaXfVuJL?si=3qma8bvbTDKtNEuiwNvSLw',
    appleMusic: 'https://music.apple.com/us/artist/shalyo/6782250537',
    youtube: 'https://www.youtube.com/@Shalyo-music?sub_confirmation=1',
    bandcamp: 'https://shalyo.bandcamp.com/',
    email: 'mailto:contact@shalyo.com',
  }

  return (
    <section id="contact">
      <h2>Connect</h2>
      <p className="muted">Follow and stream SHALYO on your favorite platforms.</p>
      <SocialIcons links={links} />
    </section>
  )
}
