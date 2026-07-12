import { useState } from "react"
import SoundCloudEmbed from "./Components/SoundCloudEmbed"

const tracks = [
    {
        title: "SHALYO - Black Hole",
        type: "soundcloud",
        embedSrc:
            "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2351674958&color=%236a64ac&auto_play=false&hide_related=true&show_comments=true&show_user=true&show_reposts=false&show_teaser=false&visual=true",
        artistUrl: "https://soundcloud.com/shalyo-music",
        trackUrl: "https://soundcloud.com/shalyo-music/black-hole-original-mix",
        artistName: "SHALYO",
        trackTitle: "Black Hole (Original Mix)",
    },
    {
        title: "Example MP3 Track",
        type: "audio",
        audioSrc: "public/assets/example.mp3",
        description: "Use this slot for an MP3 preview or replace it with a Spotify/YouTube embed.",
    },
]

export default function Tracks() {
    const [activeIndex, setActiveIndex] = useState(0)
    const track = tracks[activeIndex]

    const showPrevious = () => {
        setActiveIndex((current) => (current - 1 + tracks.length) % tracks.length)
    }

    const showNext = () => {
        setActiveIndex((current) => (current + 1) % tracks.length)
    }

    return (
        <section id="tracks">
            <h2>Tracks</h2>
            <div className="track-carousel">
                <div className="track-meta">
                    <div>
                        <h3>{track.title}</h3>
                        {track.description && <p className="muted">{track.description}</p>}
                    </div>
                    <div className="carousel-controls">
                        <button type="button" className="carousel-button" onClick={showPrevious}>
                            Previous
                        </button>
                        <span className="carousel-counter">
                            {activeIndex + 1} / {tracks.length}
                        </span>
                        <button type="button" className="carousel-button" onClick={showNext}>
                            Next
                        </button>
                    </div>
                </div>
                <div className="track-card">
                    {track.type === "soundcloud" ? (
                        <SoundCloudEmbed
                            embedSrc={track.embedSrc}
                            artistUrl={track.artistUrl}
                            trackUrl={track.trackUrl}
                            artistName={track.artistName}
                            trackTitle={track.trackTitle}
                        />
                    ) : (
                        <audio controls preload="none" style={{ width: "100%" }}>
                            <source src={track.audioSrc} type="audio/mpeg" />
                            Your browser does not support the audio element.
                        </audio>
                    )}
                </div>
            </div>
        </section>
    )
}
