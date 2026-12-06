import './Aboutme.css';

export default function AboutMe() {
  return (
    <section className="about-profile" aria-labelledby="about-heading">
      <h2 data-scroll-stop id="about-heading">About me<span aria-hidden="true">.</span></h2>
      <div className="about-spread">
        <figure>
          <img src="/ME6.png" width="1939" height="1080" loading="lazy" decoding="async"
            alt="Sharan smiling with headphones around his neck" />
          <figcaption>Sharanprakash R Kasbag</figcaption>
        </figure>
        <div className="about-story">
          <p className="about-intro">I’m Sharan. I write software, study security, and draw.</p>
          <p>I’m interested in the point where development meets security. With Diomede, I worked on bringing medical scans into a browser. With Twiny, I got to write both the phone app and the firmware it talks to. I like getting to know both sides of a system.</p>
          <div className="about-entry">
            <h3>Education</h3>
            <div>
              <p className="about-degree">B.Tech in Computer Science</p>
              <p>IIIT Dharwad <span className="about-separator" aria-hidden="true">/</span> Class of 2028</p>
            </div>
          </div>
          <div className="about-entry">
            <h3>Outside code</h3>
            <p>I draw digitally, make 3D work in Blender, and edit video in DaVinci Resolve. I’m drawn to sci-fi and fantasy, especially the imagery of knighthood. Give me a helmet silhouette or a strange, watchful eye and I’ll happily sketch it.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
