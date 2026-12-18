import { useState, useEffect } from 'react'
import InstagramEmbed from './Components/InstagramEmbed'

// Latest @shalyo_music posts. Refreshed weekly by Muse - do not edit by hand.
const posts = [
  { title: 'Talking with aliens', permalink: 'https://www.instagram.com/reel/Df2P6ejA8cz/?utm_source=ig_embed&utm_campaign=loading' },
  { title: 'Tip that makes order', permalink: 'https://www.instagram.com/reel/De9qSf6Aze9/?utm_source=ig_embed&utm_campaign=loading' },
  { title: 'Unusual EP - out now', permalink: 'https://www.instagram.com/p/DcWYOyfAQ-O/?utm_source=ig_embed&utm_campaign=loading' },
  { title: 'Weekend of music', permalink: 'https://www.instagram.com/reel/Db0ug-cAglb/?utm_source=ig_embed&utm_campaign=loading' },
  { title: 'Black Hole - out now', permalink: 'https://www.instagram.com/p/Dak771oAEbB/?utm_source=ig_embed&utm_campaign=loading' },
  { title: 'The loop in my head', permalink: 'https://www.instagram.com/reel/DaA0BOSNen8/?utm_source=ig_embed&utm_campaign=loading' },
]

export default function Videos() {
  const [activeIndex, setActiveIndex] = useState(0)
  const post = posts[activeIndex]
  useEffect(() => {
    if (typeof window !== 'undefined' && window.instgrm && window.instgrm.Embeds) {
      window.instgrm.Embeds.process()
    }
  }, [activeIndex])
  const showPrevious = () => setActiveIndex((c) => (c - 1 + posts.length) % posts.length)
  const showNext = () => setActiveIndex((c) => (c + 1) % posts.length)
  return (
    <section id="videos" aria-labelledby="videos-heading">
      <p className="eyebrow">Watch</p>
      <h2 id="videos-heading">Videos / Instagram</h2>
      <div className="track-meta">
        <h3>{post.title}</h3>
        <div className="carousel-controls">
          <button type="button" className="carousel-button" onClick={showPrevious} aria-label="Previous video">Previous</button>
          <span className="carousel-counter" aria-live="polite">{activeIndex + 1} / {posts.length}</span>
          <button type="button" className="carousel-button" onClick={showNext} aria-label="Next video">Next</button>
        </div>
      </div>
      <div className="video-grid">
        <div className="video-card"><InstagramEmbed key={post.permalink} permalink={post.permalink} /></div>
      </div>
    </section>
  )
}
