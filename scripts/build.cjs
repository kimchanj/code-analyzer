const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const sample = JSON.parse(read("examples/petclinic/data.json"));
const payload = Buffer.from(JSON.stringify(sample)).toString("base64");
const script = read("src/app.js").replace("DATA_TOKEN", () => payload);
const html = read("src/index.html")
  .replace("/* INLINE_CSS */", () => read("src/theme.css"))
  .replace("/* INLINE_JS */", () => script);
if (!html.includes(payload) || !html.includes("<style>"))
  throw Error("Missing build marker");
fs.writeFileSync(path.join(root, "index.html"), html);
console.log("Built index.html");
