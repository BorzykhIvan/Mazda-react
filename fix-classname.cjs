// fix-classname.js
const fs = require("fs");
const path = require("path");

// Папка проекта (где лежит src)
const folder = path.join(__dirname, "src");

function replaceClass(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  const fixed = content.replace(/\bclass=/g, "className=");
  fs.writeFileSync(filePath, fixed, "utf8");
  console.log(`Fixed: ${filePath}`);
}

function walkDir(dir) {
  fs.readdirSync(dir).forEach((file) => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (file.endsWith(".jsx")) {
      replaceClass(fullPath);
    }
  });
}

// Запускаем обход папки src
walkDir(folder);
console.log("Done!");
