const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const files = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["index.html", "text/html; charset=utf-8"]],
  ["/style.css", ["style.css", "text/css; charset=utf-8"]],
  ["/app.js", ["app.js", "text/javascript; charset=utf-8"]],
  ["/library.js", ["library.js", "text/javascript; charset=utf-8"]],
]);

// Local development only. GitHub Pages serves these modules directly.
for (const name of ["data", "history", "recorder", "pose", "tour"]) {
  files.set("/" + name + ".js", [
    name + ".js",
    "text/javascript; charset=utf-8",
  ]);
}
const server = http.createServer((req, res) => {
  const asset = files.get(req.url.split("?")[0]);
  if (!asset) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  fs.readFile(path.join(__dirname, asset[0]), (error, contents) => {
    if (error) {
      res.writeHead(500);
      res.end("Unable to read asset");
      return;
    }
    res.writeHead(200, {
      "Content-Type": asset[1],
      "Cache-Control": "no-store",
    });
    res.end(contents);
  });
});
server.on("error", (error) => {
  console.error(`Unable to start server: ${error.message}`);
  process.exitCode = 1;
});
server.listen(4173, "127.0.0.1", () =>
  console.log("Open http://127.0.0.1:4173"),
);
