export default function SoundCloudEmbed({
  embedSrc,
  artistUrl,
  trackUrl,
  artistName = "SHALYO",
  trackTitle = "Track",
}) {
  return (
    <div style={{ width: "100%" }}>
      <iframe
        width="100%"
        height="300"
        scrolling="no"
        frameBorder="0"
        allow="autoplay; encrypted-media"
        src={embedSrc}
      />
      
      <div
        style={{
          fontSize: "10px",
          color: "#cccccc",
          lineBreak: "anywhere",
          wordBreak: "normal",
          overflow: "hidden",
          whiteSpace: "nowrap",
          textOverflow: "ellipsis",
          fontFamily: "Interstate, Lucida Grande, Lucida Sans Unicode, Lucida Sans, Garuda, Verdana, Tahoma, sans-serif",
          fontWeight: 100,
        }}
      >
        <a
          href={artistUrl}
          title={artistName}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#cccccc", textDecoration: "none" }}
        >
          {artistName}
        </a>
        {" "}·{" "}
        <a
          href={trackUrl}
          title={trackTitle}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#cccccc", textDecoration: "none" }}
        >
          {trackTitle}
        </a>
      </div>
    </div>
  );
}