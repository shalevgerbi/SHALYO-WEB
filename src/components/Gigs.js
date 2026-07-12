import Image from "next/image";

export default function Gigs(){
  return (
    <section id="gigs">
      <h2>Upcoming Gigs</h2>
      <ul id="gigs-list" className="gigs-list">
        <li><strong>2026-08-01</strong> - Event Name - City, Venue</li>
        <li><strong>2026-09-12</strong> - Festival Name - City</li>
      </ul>
    </section>
  )
}
