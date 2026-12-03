// GitHub Pages-д зориулж src хавтсыг docs руу хуулна (Pages эх үүсвэр: main /docs).
import fs from "node:fs";

fs.rmSync("docs", { recursive: true, force: true });
fs.cpSync("src", "docs", {
  recursive: true,
  filter: (p) => !p.replaceAll("\\", "/").includes("/scss") && !p.replaceAll("\\", "/").includes("/tools"),
});
fs.writeFileSync("docs/.nojekyll", "");
console.log("src -> docs хуулагдлаа");
