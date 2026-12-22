// Finds the images, PDFs and project text files in the content/ folder.
// New files are picked up automatically, so nothing here needs editing when media is added.

const imageUrls = import.meta.glob(
  "/content/images/**/*.{png,jpg,jpeg,webp,gif,svg,avif,PNG,JPG,JPEG,WEBP,GIF,SVG,AVIF}",
  { eager: true, import: "default", query: "?url" },
);
const pdfUrls = import.meta.glob("/content/pdfs/*.{pdf,PDF}", { eager: true, import: "default", query: "?url" });
const projectFiles = import.meta.glob("/content/text/projects/*.yaml", { eager: true, import: "default" });

/** Web address of one image, e.g. imageUrl("about/team-photo.webp"). */
export const imageUrl = (name) => imageUrls[`/content/images/${name}`];

/** Web address of one PDF, e.g. pdfUrl("Sponsorship-Guide-2026-27.pdf"). */
export const pdfUrl = (name) => pdfUrls[`/content/pdfs/${name}`];

/** Every image in a folder, in file name order. */
export const imagesInFolder = (folder) =>
  Object.keys(imageUrls)
    .filter((path) => path.startsWith(`/content/images/${folder}/`))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    .map((path) => imageUrls[path]);

/** Every project, in display order. The file name is the web address: sabatier.yaml is /sabatier. */
export const projects = Object.entries(projectFiles)
  .map(([path, project]) => ({ ...project, slug: path.split("/").pop().replace(".yaml", "") }))
  .sort((a, b) => a.order - b.order);
