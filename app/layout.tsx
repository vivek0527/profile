import "./stories.css";
import "./style.css";
import "./vista.css";
import "./journey.css";
import "./opening.css";
import "./cards.css";
import localFont from "next/font/local";
import { Frame } from "./ui";
import { github, linkedin } from "./registry";
const sans = localFont({
  src: "../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
  variable: "--sans",
  weight: "100 900",
});
const mono = localFont({
  src: "../node_modules/next/dist/next-devtools/server/font/geist-mono-latin.woff2",
  variable: "--mono",
  weight: "100 900",
});
const base = process.env.SITE_URL;
export const metadata = {
  metadataBase: base ? new URL(base) : undefined,
  title: {
    default: "Vivek Kumar Yadav · Software Engineer & AI Developer",
    template: "%s | Vivek Kumar Yadav",
  },
  icons: { icon: "/icon.svg" },
  description:
    "Engineering beyond interfaces. Explore software systems and computer vision research by Vivek Kumar Yadav, NIT Rourkela.",
  ...(base
    ? {
        alternates: { canonical: "/" },
        openGraph: { images: ["/cover.png"] },
        twitter: { card: "summary_large_image", images: ["/cover.png"] },
      }
    : {}),
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable + " " + mono.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Vivek Kumar Yadav",
              sameAs: [github, linkedin],
              jobTitle: "Software Engineer",
              affiliation: {
                "@type": "CollegeOrUniversity",
                name: "National Institute of Technology Rourkela",
              },
            }),
          }}
        />
        <Frame>{children}</Frame>
      </body>
    </html>
  );
}
