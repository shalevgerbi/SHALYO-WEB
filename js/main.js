// Basic client-side helpers for the SHALYO page
document.addEventListener('DOMContentLoaded', ()=>{
  // Example: replace the bio content if you want to inject it dynamically
  const bio = document.getElementById('bio-text')
  if(bio && bio.textContent.trim().length===0){
    bio.textContent = 'SHALYO — psytrance producer and DJ. Add your bio in index.html or here.'
  }

  // If Instagram embeds were added dynamically, call window.instgrm.Embeds.process()
  if(window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process==='function'){
    window.instgrm.Embeds.process()
  }
})
