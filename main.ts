// Swap ASCII letter case byte by byte; every other byte is untouched,
// so UTF-8 sequences and a BOM pass through exactly as they arrived.
const fs = require("fs");
const name = fs.readdirSync("/input").find((n) => n.endsWith(".in"));
const data = fs.readFileSync("/input/" + name);
for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if ((b >= 65 && b <= 90) || (b >= 97 && b <= 122)) data[i] = b ^ 32;
}
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), data);
