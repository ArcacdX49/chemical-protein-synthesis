import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import "glisse/styles.css";
import "./app/styles.css";
import "./app/glisse-site.css";
import Home from "./app/page";

const root = createRoot(document.getElementById("root")!);
flushSync(() => root.render(<Home />));

function addScript(src: string, module = true) {
  const script = document.createElement("script");
  if (module) script.type = "module";
  script.src = src;
  document.body.appendChild(script);
}

addScript("./script.js", false);
addScript("./site-interactions.js");
if (import.meta.env.MODE === "worker") addScript("./qa.js");
else {
  const button = document.querySelector<HTMLButtonElement>("#image-copy");
  if (button) {
    button.textContent = "打开原图";
    button.onclick = () => {
      const img = document.querySelector<HTMLImageElement>("#dialog-image");
      if (img?.src) window.open(img.src, "_blank", "noopener,noreferrer");
    };
  }
}
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
