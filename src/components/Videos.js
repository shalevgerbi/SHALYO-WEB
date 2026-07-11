import { useState, useEffect } from 'react'
import InstagramEmbed from './Components/InstagramEmbed'

const posts = [
  {
    title: 'SHALYO White Noise',
    permalink: 'https://www.instagram.com/reel/DZsRG__CMNy/?utm_source=ig_embed&utm_campaign=loading',
  },
  {
    title: 'SHALYO Black Hole Teaser',
    permalink: 'https://www.instagram.com/reel/DZ7t56xNrsJ/?utm_source=ig_embed&utm_campaign=loading',
  },
    {
    title: 'SHALYO Black Hole',
    permalink: 'https://www.instagram.com/p/Dak771oAEbB/?utm_source=ig_embed&utm_campaign=loading',
  },
]

export default function Videos(){
  const [activeIndex, setActiveIndex] = useState(0)
  const post = posts[activeIndex]

  useEffect(()=>{
    if(typeof window !== 'undefined' && window.instgrm && window.instgrm.Embeds){
      window.instgrm.Embeds.process()
    }
  },[activeIndex])

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + posts.length) % posts.length)
  }

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % posts.length)
  }

  return (
    <section id="videos">
      <h2>Videos / Instagram</h2>
      <p className="muted">Swipe through Instagram posts and videos.</p>
      <div className="track-meta">
        <div>
          <h3>{post.title}</h3>
        </div>
        <div className="carousel-controls">
          <button type="button" className="carousel-button" onClick={showPrevious}>
            Previous
          </button>
          <span className="carousel-counter">
            {activeIndex + 1} / {posts.length}
          </span>
          <button type="button" className="carousel-button" onClick={showNext}>
            Next
          </button>
        </div>
      </div>

      <div className="video-grid">
        <div className="video-card">
          <InstagramEmbed key={post.permalink} permalink={post.permalink} />
        </div>
      </div>
    </section>
  )
}

// <script async src="//www.instagram.com/embed.js"></script>
