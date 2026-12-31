import { createRoot } from "react-dom/client";
import { Frame } from "../app/ui";
import Home from "../app/page";
import Case from "../app/projects/[slug]/page";
const root = createRoot(document.getElementById("root"));
function go(url) {
  const [path, id] = url.split("#");
  if (path.startsWith("/projects/"))
    location.hash = "!" + path + (id ? "#" + id : "");
  else location.hash = id || "top";
}
window.jumpTo = go;
document.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a) return;
  const s = a.getAttribute("href");
  if (s.endsWith(".pdf")) {
    e.preventDefault();
    const dl = document.createElement("a");
    dl.href = EMBEDDED_PDF;
    dl.download = "Vivek_Kumar_Yadav.pdf";
    dl.click();
  } else if (s.startsWith("/")) {
    e.preventDefault();
    go(s);
  } else if (s.startsWith("#")) {
    e.preventDefault();
    go(
      (location.hash.startsWith("#!")
        ? location.hash.slice(2).split("#")[0]
        : "/") + s,
    );
  }
});
async function render() {
  const [path, id] = location.hash.startsWith("#!")
    ? location.hash.slice(2).split("#")
    : ["/", location.hash.slice(1)];
  let child =
    path === "/" ? (
      <Home />
    ) : (
      await Case({ params: Promise.resolve({ slug: path.split("/")[2] }) })
    );
  root.render(<Frame key={path}>{child}</Frame>);
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (id) document.getElementById(id)?.scrollIntoView();
      else scrollTo(0, 0);
    }),
  );
}
addEventListener("hashchange", render);
render();
