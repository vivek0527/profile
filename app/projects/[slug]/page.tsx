import { Experiment } from "../../experiments";
import Benchmark from "../../benchmark";
import { registry, repoURL } from "../../registry";
import { Lab, MapView, Workflows } from "../../labs";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return registry.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    p = registry.find((p) => p.slug === slug);
  return {
    title: p?.name,
    description: p?.intro,
    ...(process.env.SITE_URL
      ? {
          alternates: { canonical: "/projects/" + slug + "/" },
          openGraph: {
            title: p?.name,
            description: p?.intro,
            images: ["/cover.png"],
          },
        }
      : {}),
  };
}
export default async function Case({ params }: Props) {
  const { slug } = await params,
    id = registry.findIndex((p) => p.slug === slug);
  if (id < 0) notFound();
  const p = registry[id],
    next = registry[(id + 1) % registry.length],
    url = repoURL(p);
  return (
    <div id="work" className="wrap study">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: p.name,
            description: p.intro,
            author: { "@type": "Person", name: "Vivek Kumar Yadav" },
            sameAs: url,
          }),
        }}
      />
      <a href="/#work" className="under">
        ← All work
      </a>
      <div className="section">
        <small>
          {p.when} / {p.status}
        </small>
        <h1>
          {p.name}
          <span>.</span>
        </h1>
        <p className="lead">{p.intro}</p>
        <div className="stack">{p.tools}</div>
        {id === 1 && (
          <p>
            TravelBuddy interface by{" "}
            <a className="under" href="https://github.com/211abhi">
              Abhishek Chaudhary <ArrowUpRight />
            </a>
          </p>
        )}
        <div className="jump">
          {[
            "Overview",
            "Experiment",
            "Architecture",
            "Data",
            "Results",
            "Sources",
          ].map((s) => (
            <a key={s} href={"#" + s.toLowerCase()}>
              {s}
            </a>
          ))}
        </div>
      </div>
      <div className="overview" id="overview">
        <div>
          <small>01 / Context</small>
          <h3>The problem</h3>
          <p>{p.problem}</p>
          <a className="under" href={url}>
            {id === 3 ? "Xception baseline" : "Source code"} <ArrowUpRight />
          </a>
        </div>
        {id < 4 && <Lab id={id} />}
      </div>
      <Experiment id={id} />
      <section className="section" id="architecture">
        <small>02 / Interactive walkthrough</small>
        <h3>
          {id === 2 || id === 3 ? "Training pipeline" : "System architecture"}
        </h3>
        <MapView project={p} />
      </section>
      <section className="section" id="data">
        <small>03 / Implementation</small>
        <h3>{id === 3 ? "Xception baseline" : "Data and design"}</h3>
        <p>{p.data}</p>
        {id < 2 && <MapView project={p} entity />}
        {id === 0 && (
          <details>
            <summary>Example attendance request</summary>
            <pre>
              {JSON.stringify(
                {
                  classId: "sample-class",
                  dateAD: "2026-04-14",
                  dateBS: "2083-01-01",
                  attendanceList: [
                    { studentId: "sample-student", status: "PRESENT" },
                  ],
                },
                null,
                2,
              )}
            </pre>
            <p>
              The response confirms the batch. The caller does not choose the
              marking user or college.
            </p>
          </details>
        )}
      </section>
      {id === 0 && <Workflows />}
      <section className="section" id="results">
        <small>04 / Evidence</small>
        <h3>Results and limits</h3>
        <p>{p.result}</p>
        {id === 2 && (
          <table>
            <caption>Held-out test · 11,250 images</caption>
            <thead>
              <tr>
                <th>Model</th>
                <th>Parameters</th>
                <th>Errors</th>
                <th>Macro F1</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>VGG16</td>
                <td>134,281,029</td>
                <td>166</td>
                <td>98.52%</td>
              </tr>
              <tr>
                <td>Swin-T</td>
                <td>27,523,199</td>
                <td>137</td>
                <td>98.78%</td>
              </tr>
            </tbody>
          </table>
        )}
        {id === 2 && <Benchmark />}
        <p>{p.challenge}</p>
        <h4>Next experiment</h4>
        <p>{p.next}</p>
      </section>
      <section className="section" id="sources">
        <small>05 / Resources</small>
        <h3>Read the source</h3>
        {p.sources.split("|").map((path) => (
          <a key={path} href={url + "/blob/HEAD/" + path}>
            {path} <ArrowUpRight />
          </a>
        ))}
        <a href="/Vivek_Kumar_Yadav.pdf" download>
          Résumé <ArrowUpRight />
        </a>
      </section>
      <a className="nextcase" href={"/projects/" + next.slug + "/"}>
        Next / {next.name} <ArrowRight />
      </a>
    </div>
  );
}
