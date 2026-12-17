export default function Live() {
  return (
    <section id="live" aria-labelledby="live-heading">
      <p className="eyebrow">Live</p>
      <h2 id="live-heading">Next show</h2>
      <div className="live-card">
        <div className="live-date" aria-hidden="true">
          <span className="live-day">15</span>
          <span className="live-month">Jan 2027</span>
        </div>
        <div>
          <h3>SHALYO live set - psytrance party</h3>
          <p className="muted">
            A full 1 hour 45 minute live set on January 15, 2027. More
            details soon on Instagram.
          </p>
          <div className="cta-row">
            <a className="btn btn-ghost" href="https://www.instagram.com/shalyo_music" target="_blank" rel="noopener noreferrer">
              Follow for updates
            </a>
            <a className="btn btn-ghost" href="mailto:contact@shalyo.com?subject=Booking%20SHALYO">
              Book SHALYO
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
