// Lets the site import the plain-text files in content/text/, and stops with a
// readable message when a file has a typo or names an image/PDF that isn't there.
import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";

const IMAGE = /\.(png|jpe?g|webp|gif|svg|avif|heic)$/i;
const PDF = /\.pdf$/i;

function listFiles(folder) {
  return fs
    .readdirSync(folder, { recursive: true })
    .map((file) => file.replaceAll("\\", "/"));
}

function findMissingFiles(value, files, missing = []) {
  if (typeof value === "string") {
    const isLink = /^https?:/i.test(value) || value.includes("\n");
    // Compared as text, because the web server (unlike Windows) treats "Photo.JPG" and "photo.jpg" as different.
    if (!isLink && IMAGE.test(value) && !files.images.includes(value)) missing.push(`content/images/${value}`);
    if (!isLink && PDF.test(value) && !files.pdfs.includes(value)) missing.push(`content/pdfs/${value}`);
  } else if (value && typeof value === "object") {
    for (const item of Object.values(value)) findMissingFiles(item, files, missing);
  }
  return missing;
}

export default function contentPlugin(contentFolder) {
  return {
    name: "site-content",
    transform(source, id) {
      const file = id.split("?")[0];
      if (!file.endsWith(".yaml")) return null;
      const name = path.relative(path.dirname(contentFolder), file).replaceAll("\\", "/");

      let data;
      try {
        data = parse(source);
      } catch (error) {
        this.error(
          `Typo in ${name}: ${error.message}\n` +
            'Check that the spacing matches the lines around it, and put "quotes" around any one-line text that contains a colon.',
        );
      }

      const missing = findMissingFiles(data, {
        images: listFiles(path.join(contentFolder, "images")),
        pdfs: listFiles(path.join(contentFolder, "pdfs")),
      });
      if (missing.length > 0) {
        this.error(
          `${name} mentions a file that doesn't exist:\n  ${missing.join("\n  ")}\n` +
            "Check the spelling, including capital letters and the ending (.jpg, .png, ...).",
        );
      }

      return { code: `export default ${JSON.stringify(data)};`, map: null };
    },
  };
}
