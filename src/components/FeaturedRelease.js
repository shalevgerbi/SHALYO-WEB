import { useEffect, useState } from 'react'
import Image from 'next/image'

const RELEASE_DATE = new Date('2027-01-07T00:00:00+02:00')

function getTimeLeft() {
  const diff = RELEASE_DATE.getTime() - Date.now()
  if (diff <= 0) return null
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  }
}

export default function FeaturedRelease() {
  const [timeLeft, setTimeLeft] = useState(null)

  useEffect(() => {
    setTimeLeft(getTimeLeft())
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="release" aria-labelledby="release-heading">
      <p className="eyebrow">New single - out 07.01.2027</p>
      <h2 id="release-heading">Melting Point</h2>
      <div className="release-grid">
        <div className="release-art">
          <Image
            src="/assets/melting-point-cover.jpg"
            alt="SHALYO - Melting Point cover art: a black crystal in a molten golden cave with astronauts"
            width={1206}
            height={1206}
            sizes="(max-width: 720px) 100vw, 420px"
          />
        </div>
        <div className="release-copy">
          <p>
            The new SHALYO single <strong>Melting Point</strong> drops on
            January 7, 2027. Pre-save it now so it lands in your library the
            moment it is out.
          </p>
          {timeLeft ? (
            <div className="countdown" role="timer" aria-label="Countdown to the Melting Point release">
              {[
                ['Days', timeLeft.days],
                ['Hours', timeLeft.hours],
                ['Minutes', timeLeft.minutes],
                ['Seconds', timeLeft.seconds],
              ].map(([label, value]) => (
                <div className="countdown-unit" key={label}>
                  <span className="countdown-value">{String(value).padStart(2, '0')}</span>
                  <span className="countdown-label">{label}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="muted">Melting Point is out now - go listen.</p>
          )}
          <div className="cta-row">
            <a className="btn btn-primary" href="https://too.fm/shalyo-melting-point" target="_blank" rel="noopener noreferrer">
              Pre-save Melting Point
            </a>
            <a className="btn btn-ghost" href="https://soundcloud.com/shalyo-music" target="_blank" rel="noopener noreferrer">
              Listen on SoundCloud
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
