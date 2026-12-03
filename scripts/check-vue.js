const fs = require("fs");
const path = require("path");
const { parse, compileScript, compileTemplate } = require("vue/compiler-sfc");

const root = path.resolve(__dirname, "..");
const errors = [];
let count = 0;

function scan(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      scan(file);
      continue;
    }
    if (!entry.name.endsWith(".vue")) continue;
    count += 1;
    const source = fs.readFileSync(file, "utf8");
    const result = parse(source, { filename: file });
    for (const error of result.errors) errors.push(`${file}: ${error.message}`);
    if (result.descriptor.scriptSetup) {
      try {
        compileScript(result.descriptor, { id: "static-check" });
      } catch (error) {
        errors.push(`${file}: ${error.message}`);
      }
    }
    if (result.descriptor.template) {
      const compiled = compileTemplate({
        source: result.descriptor.template.content,
        filename: file,
        id: "static-check",
      });
      for (const error of compiled.errors) errors.push(`${file}: ${error.message}`);
    }
  }
}

scan(path.join(root, "pages"));
scan(path.join(root, "components"));
console.log(`Vue SFC static check: ${count} files, ${errors.length} errors`);
errors.forEach((error) => console.error(error));
if (errors.length) process.exitCode = 1;
