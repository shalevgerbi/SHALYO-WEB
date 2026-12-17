import SoundCloudEmbed from "./Components/SoundCloudEmbed"

export default function Tracks() {
  return (
    <section id="tracks" aria-labelledby="tracks-heading">
      <p className="eyebrow">Listen</p>
      <h2 id="tracks-heading">Tracks</h2>
      <div className="track-card">
        <h3>SHALYO - Black Hole</h3>
        <SoundCloudEmbed
          embedSrc="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2351674958&color=%236a64ac&auto_play=false&hide_related=true&show_comments=true&show_user=true&show_reposts=false&show_teaser=false&visual=true"
          artistUrl="https://soundcloud.com/shalyo-music"
          trackUrl="https://soundcloud.com/shalyo-music/black-hole-original-mix"
          artistName="SHALYO"
          trackTitle="Black Hole (Original Mix)"
        />
      </div>
      <p className="muted">More music on <a href="https://soundcloud.com/shalyo-music" target="_blank" rel="noopener noreferrer">SoundCloud</a> and <a href="https://open.spotify.com/artist/5unBdfInHHWSnECaXfVuJL" target="_blank" rel="noopener noreferrer">Spotify</a>.</p>
    </section>
  )
}
