import Script from 'next/script';
import { useEffect } from 'react';

export default function InstagramEmbed({ permalink }) {
  useEffect(() => {
    if (window.instgrm) {
      window.instgrm.Embeds.process();
    }
  }, [permalink]);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
      <blockquote
        className="instagram-media"
        data-instgrm-captioned
        data-instgrm-permalink={permalink}
        data-instgrm-version="14"
        style={{
          background: '#FFF',
          border: 0,
          borderRadius: '3px',
          boxShadow: '0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)',
          margin: '1px',
          maxWidth: '540px',
          minWidth: '326px',
          padding: 0,
          width: 'calc(100% - 2px)'
        }}
      >
        {/* The Instagram script will automatically inject the post here */}
      </blockquote>

      {/* Next.js optimized script loading */}
      <Script 
        src="//www.instagram.com/embed.js" 
        strategy="lazyOnload" 
      />
    </div>
  );
}