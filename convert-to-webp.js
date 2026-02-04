import fs from "fs";
import path from "path";
import sharp from "sharp";

const inputDir = path.join(process.cwd(), "public/speakers");

// Extensiones a convertir
const validExtensions = [".jpg", ".jpeg", ".png", ".gif"];

function convertImages(dir) {
  fs.readdirSync(dir).forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      // Procesa subcarpetas recursivamente
      convertImages(filePath);
    } else if (validExtensions.includes(path.extname(file).toLowerCase())) {
      const outPath = filePath.replace(path.extname(file), ".webp");

      sharp(filePath)
        .webp({ quality: 80 })
        .toFile(outPath)
        .then(() => {
          console.log(`✅ Convertido: ${outPath}`);
          fs.unlinkSync(filePath); // elimina el original (JPG/PNG/etc.)
        })
        .catch((err) => console.error(`❌ Error en ${file}:`, err));
    }
  });
}

convertImages(inputDir);
