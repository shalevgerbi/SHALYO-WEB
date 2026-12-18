export default function Tracks() {
  return (
    <section id="tracks" aria-labelledby="tracks-heading">
      <p className="eyebrow">Listen</p>
      <h2 id="tracks-heading">Tracks</h2>
      <div className="track-card">
        <h3>All SHALYO music</h3>
        <iframe
          title="SHALYO on SoundCloud - all tracks"
          width="100%"
          height="450"
          scrolling="no"
          frameBorder="no"
          allow="autoplay; encrypted-media"
          loading="lazy"
          src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/shalyo-music&color=%23ff5500&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false"
        />
      </div>
      <p className="muted">More music on <a href="https://soundcloud.com/shalyo-music" target="_blank" rel="noopener noreferrer">SoundCloud</a> and <a href="https://open.spotify.com/artist/5unBdfInHHWSnECaXfVuJL" target="_blank" rel="noopener noreferrer">Spotify</a>.</p>
    </section>
  )
}
