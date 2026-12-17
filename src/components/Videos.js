import { useState, useEffect } from 'react'
import InstagramEmbed from './Components/InstagramEmbed'

const posts = [
  { title: 'SHALYO White Noise', permalink: 'https://www.instagram.com/reel/DZsRG__CMNy/?utm_source=ig_embed&utm_campaign=loading' },
  { title: 'SHALYO Black Hole Teaser', permalink: 'https://www.instagram.com/reel/DZ7t56xNrsJ/?utm_source=ig_embed&utm_campaign=loading' },
  { title: 'SHALYO Black Hole', permalink: 'https://www.instagram.com/p/Dak771oAEbB/?utm_source=ig_embed&utm_campaign=loading' },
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
