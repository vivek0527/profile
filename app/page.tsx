import { Toolkit } from "./experiments";
import { Craft } from "./craft";
import { Summary } from "./posters";
import { Art, Hero } from "./ui";
import { Journey, Showcase, Findings } from "./journey";
import { Explorer } from "./labs";
import { featured, repoURL, github } from "./registry";
import { ArrowUpRight, ArrowRight } from "lucide-react";
const timeline = [
  [
    "Jul – Nov 2026",
    "NIT Rourkela",
    "Computer vision research",
    "Compared VGG16 with Swin-T across five varieties of rice and examined which classes gained or lost accuracy.",
  ],
  [
    "Jun 2026",
    "GLA University",
    "Machine learning research",
    "Evaluated CT classification pipelines with patient-level splits across four feature extractors and nine classifiers.",
  ],
  [
    "Jul 2025",
    "CodeQuity Hackathon",
    "Team member",
    "Built digital tools with a team to address community challenges at NIT Rourkela.",
  ],
  [
    "Spring 2024",
    "NIT Rourkela college fest",
    "Volunteer",
    "Managed registrations and helped organize technical workshops.",
  ],
  [
    "Aug 2023 – Jul 2027",
    "NIT Rourkela",
    "B.Tech · Computer Science and Engineering",
    "Expected graduation in 2027. Coursework includes algorithms, databases, operating systems, computer networks, artificial intelligence and machine learning.",
  ],
];
export default function Home() {
  return (
    <>
      <Hero />
      <div className="wrap">
        <section className="section" id="work">
          <small>01 / Software &amp; research</small>
          <h2>
            Selected <em>work</em>
            <span>.</span>
          </h2>
          <div className="jump">
            {featured.map((p, i) => (
              <a key={p.slug} href={"#" + p.slug}>
                0{i + 1}{" "}
                {
                  [
                    "Digital Campus",
                    "TravelBuddy",
                    "Rice varieties",
                    "Pancreatic CT",
                  ][i]
                }
              </a>
            ))}
          </div>
          {featured.map((p, i) => (
            <article
              className={"chapter chapter-" + i}
              id={p.slug}
              key={p.slug}
            >
              <Showcase id={i} />
              <div className="desc">
                <Summary id={i} />
                <div className="actions">
                  <a href={"/projects/" + p.slug + "/"} className="primary">
                    See how I built it <ArrowRight />
                  </a>
                  <a href={repoURL(p)}>
                    {i === 3 ? "Baseline" : "GitHub"} <ArrowUpRight />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>
        <Craft />
        <section id="experience" className="section">
          <small>02 / Education &amp; experience</small>
          <h2>
            My <em>timeline</em>
            <span>.</span>
          </h2>
          <Journey items={timeline} />
        </section>
        <section className="section" id="research">
          <small>03 / Research notes</small>
          <h2>
            Behind the <em>numbers</em>
            <span>.</span>
          </h2>
          <div className="halves">
            {featured.slice(2).map((p, i) => (
              <a key={p.slug} href={"/projects/" + p.slug + "/#results"}>
                <Findings ct={!!i} />
                <h3>
                  {i ? "36 pipelines" : "29 fewer errors"} <ArrowUpRight />
                </h3>
                <p>
                  {i
                    ? "Why patient-level splits matter for pancreatic CT classification."
                    : "How a smaller transformer changed performance across five rice varieties."}
                </p>
              </a>
            ))}
          </div>
        </section>
        <section id="github" className="section">
          <small>04 / Public repositories</small>
          <h2>
            GitHub <em>projects</em>
            <span>.</span>
          </h2>
          <Explorer />
          <a className="under" href={github}>
            GitHub profile <ArrowUpRight />
          </a>
        </section>
        <section id="about" className="section about">
          <div>
            <small>05 / About me</small>
            <h2>
              From Janakpur
              <br />
              to Rourkela<span>.</span>
            </h2>
            <p>
              I’m Vivek, a Computer Science and Engineering student from Nepal.
              I’m interested in what happens after someone clicks a button. Who
              can see the record? How did a recommendation get there? What does
              a model miss?
            </p>
            <p>
              I work across full-stack software and AI. I’m looking for
              internships and graduate roles where I can build and test products
              with a team.
            </p>
            <details>
              <summary>Additional résumé skills</summary>
              <p>
                Python, C++, Java, JavaScript, SQL, FastAPI, MySQL, MongoDB,
                Supabase Auth, Git, VS Code, Jupyter, NumPy, Pandas and
                Firebase.
              </p>
            </details>
          </div>
          <Toolkit />
        </section>
        <section className="formLab">
          <div>
            <small>06 / Interactive playground</small>
            <h3>Knots in motion.</h3>
            <p>
              Move your pointer to tilt the form. Switch between three knots to
              see how changing the number of loops alters the silhouette.
            </p>
          </div>
          <Art />
        </section>
      </div>
    </>
  );
}
