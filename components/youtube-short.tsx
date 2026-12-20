const PLAYER_SRC = "https://www.youtube-nocookie.com/embed/qq6zBCEDKuY";
const WATCH_HREF = "https://www.youtube.com/shorts/qq6zBCEDKuY";

export function ExposedFastenerShort() {
  return (
    <section className="metal-short" aria-labelledby="exposed-fastener-short">
      <div className="metal-short__copy">
        <h2 id="exposed-fastener-short" className="plain-title">
          Exposed-fastener metal roof in Pittsburgh
        </h2>
        <p>A close-up of a finished exposed-fastener metal roof we installed in Pittsburgh, PA.</p>
        <p>
          <a href={WATCH_HREF}>Watch on YouTube</a>
        </p>
      </div>
      <div className="metal-short__frame">
        <iframe
          src={PLAYER_SRC}
          title="Exposed-fastener metal roof installation in Pittsburgh, PA."
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </section>
  );
}
