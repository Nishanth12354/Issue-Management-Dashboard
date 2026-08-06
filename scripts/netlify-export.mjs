import { spawn } from "node:child_process";
import { writeFile } from "node:fs/promises";

const server = spawn("npm", ["run", "start"], {
  env: { ...process.env, PORT: "4178" },
  stdio: ["ignore", "pipe", "pipe"],
});

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let html;
try {
  for (let attempt = 0; attempt < 40; attempt++) {
    try {
      const response = await fetch("http://localhost:4178/");
      if (response.ok) { html = await response.text(); break; }
    } catch {}
    await wait(250);
  }
  if (!html) throw new Error("Timed out while preparing the static résumé demo");
  await writeFile("dist/client/index.html", html);
  console.log("Netlify static export ready in dist/client");
} finally {
  server.kill("SIGTERM");
}
