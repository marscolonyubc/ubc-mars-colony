# 🚀 UBC Mars Colony Website

The code for **[ubcmarscolony.com](https://ubcmarscolony.com/)**.

| 🌐 Live site | 🧪 Test site (staging) |
| --- | --- |
| [ubcmarscolony.com](https://ubcmarscolony.com/) | [ubcmarscolony-staging.netlify.app](https://ubcmarscolony-staging.netlify.app/) |

> **New here?** You don't need to know how to code to make small changes.
> Find what you want to do in the table below and follow the steps.

---

## 🧭 I want to…

| I want to… | Go to |
| --- | --- |
| 👀 Understand how the website works | [How it works](#-how-it-works) |
| 💻 Set up my computer (one time only) | [One-time setup](#-one-time-setup) |
| ▶️ See the website on my own computer | [Run the site](#️-run-the-site-on-your-computer) |
| 🧑‍🚀 Add or remove a team member | [Recipe: team members](#-team-members) |
| 🤝 Add a sponsor logo | [Recipe: sponsors](#-sponsor-logos) |
| 📄 Add a new paper | [Recipe: papers](#-papers) |
| ✏️ Change some text | [Recipe: text](#️-any-text-on-the-site) |
| 🚀 Put my changes online | [Publishing](#-publishing-your-changes) |
| 🆘 Fix something that broke | [Troubleshooting](#-troubleshooting) |

---

## 🗺️ How it works

The whole journey in one picture:

```mermaid
flowchart LR
    A["💻 You edit files<br/>on your computer"] --> B["📦 You save a commit<br/>and push it to GitHub"]
    B --> C{"Which branch?"}
    C -- "staging" --> D["🧪 Test site<br/>ubcmarscolony-staging.netlify.app"]
    C -- "main" --> E["🌐 Live site<br/>ubcmarscolony.com"]
    D -. "looks good?" .-> E
```

**In plain words:**

1. 💻 The website is a folder of files.
2. 📦 That folder lives on **GitHub**, which keeps every saved version.
3. 🌐 **Netlify** watches GitHub. When something new is pushed, it updates the website within a few minutes.
4. 🧪 There are **two copies** of the site:
   - **`staging`** is a private test copy. Try things here first.
   - **`main`** is the real website everyone sees.

> ⚠️ **Golden rule:** always push to **`staging`** first, check it, and only then move changes to **`main`**.
> Neither branch is protected, so be careful with `main`, and **never delete `staging`**.

### 🧩 What's inside the website

The site is built with **React**, a tool for building websites out of reusable pieces called *components*.
Each page is one component, made from smaller ones.

```mermaid
flowchart TD
    App["🏠 App.js<br/>(the frame around every page)"] --> Nav["🧭 Top menu<br/>NavBar.js"]
    App --> Pages
    App --> Foot["🔻 Footer<br/>Contacts.js"]

    subgraph Pages["📄 Pages"]
        Home["/ <br/>Home"]
        About["/about<br/>About the team"]
        Projects["/projects<br/>Our projects"]
        Sponsors["/sponsors<br/>Sponsors"]
        Papers["/papers<br/>Papers"]
        Detail["/sabatier, /chamber,<br/>/farming, /airlock, /helios<br/>Project pages"]
    end
```

### 📁 Where things live

Most of what you'll ever touch is in the **`src`** folder.

```text
mars_colony/
├── 📄 README.md            ← you are here
├── 📄 CLAUDE.md            ← style rules (fonts, colours, corners)
├── 📁 public/              ← browser tab icon and Netlify settings
├── 📁 build/               ← ⚙️ made automatically. Don't edit by hand!
└── 📁 src/                 ← ⭐ the website itself
    ├── App.js              ← list of pages and their web addresses
    ├── App.css             ← site-wide look (colours, fonts, buttons)
    ├── 📁 components/      ← one folder per page or section
    │   ├── About Us/       ← team members and FAQ
    │   ├── Home Page/      ← home page sections
    │   ├── Nav Bar/        ← top menu
    │   ├── Papers/         ← Papers page
    │   ├── Projects/       ← Projects list and each project page
    │   ├── Sponsorships/   ← Sponsors page and logo slider
    │   └── Extras/         ← footer, social icons, banners
    ├── 📁 images/          ← all photos and logos
    ├── 📁 PDFs/            ← downloadable papers
    └── 📁 Assets/          ← fonts and the sponsorship guide PDF
```

---

## 💻 One-time setup

You only do this **once** per computer. ⏱️ About 15 minutes.

```mermaid
flowchart LR
    S1["1️⃣ Install<br/>Node.js"] --> S2["2️⃣ Install<br/>GitHub Desktop"] --> S3["3️⃣ Download<br/>the project"] --> S4["4️⃣ Install the<br/>project's parts"]
```

### 1️⃣ Install Node.js
- Go to **[nodejs.org](https://nodejs.org/)** and download the **LTS** version (it must be **22.12 or newer**).
- Run the installer and click **Next** through every screen.

### 2️⃣ Install GitHub Desktop *(easiest way to use GitHub)*
- Download it from **[desktop.github.com](https://desktop.github.com/)**.
- Sign in with your GitHub account.
- 🔑 Ask a team lead to give you access to the `marscolonyubc/ubc-mars-colony` repository.

### 3️⃣ Download the project
- In GitHub Desktop, go to **File → Clone repository**.
- Pick **`marscolonyubc/ubc-mars-colony`** and click **Clone**.

### 4️⃣ Install the project's parts
- In GitHub Desktop, go to **Repository → Open in Command Prompt** (Windows) or **Open in Terminal** (Mac).
- Copy and paste this line, then press **Enter**:

```sh
npm ci --legacy-peer-deps
```

✅ **Done when:** you see a message ending in something like `added 1234 packages`. Warnings are normal and fine.

---

## ▶️ Run the site on your computer

Run this in the terminal from the project folder:

```sh
npm start
```

✅ Your browser opens the site at **http://localhost:5173**.

✨ Leave it running. **Every time you save a file, the page updates by itself.**

🛑 To stop it, click the terminal and press **Ctrl + C**.

---

## 🍳 Recipes for common changes

> 💡 **Tip:** open the project in **[VS Code](https://code.visualstudio.com/)**, a free text editor.
> Press **Ctrl + Shift + F** (Mac: **Cmd + Shift + F**) to search every file for the words you want to change.

### 🧑‍🚀 Team members

📍 File: `src/components/About Us/TeamMembers.js`

Each person is one block like this. Copy a block, paste it, and change the details:

```js
{
  email: "mailto:name@student.ubc.ca",
  linkedin: "https://www.linkedin.com/in/their-profile/",
  name: "First Last",
  title: "Chemical Lead",
},
```

⚠️ Keep the **commas** and **quotes** exactly as they are. Most mistakes are a missing `,` or `"`.

### 🤝 Sponsor logos

```mermaid
flowchart LR
    L1["1️⃣ Add logo file to<br/>src/images/Sponsors/"] --> L2["2️⃣ Add one import line in<br/>src/images/images.js"] --> L3["3️⃣ Add it to the list in<br/>src/components/Sponsorships/SponsorsSlider.js"]
```

1. Put the logo image in `src/images/Sponsors/`. A `.png` with a transparent background looks best.
2. In `src/images/images.js`, copy an existing sponsor line and change it, for example:
   `import sponsor12 from "./Sponsors/NewCompany_logo.png";`
   Then add `sponsor_12: sponsor12,` next to the other sponsors in the list lower down the same file.
3. In `src/components/Sponsorships/SponsorsSlider.js`, add `IMAGES.sponsor_12,` to the list.

### 📄 Papers

📍 File: `src/components/Papers/IacPapers.js`

1. Put the PDF in `src/PDFs/`.
2. At the top of `IacPapers.js`, add an import line like the others:
   `import myPaperPdf from "../../PDFs/My Paper.pdf";`
3. Find the `conferences` list. Add your paper under the right conference, or copy a whole conference block to add a new one:

```js
{
  title: "Paper title",
  abstract: [`First paragraph of the abstract.`],
  file: myPaperPdf,
  downloadName: "Conference-Year-Short-Name.pdf",
},
```

🖼️ *Optional:* to show a figure beside the abstract, put an image in `src/images/papers/`, import it, and add
`figure: { src: myFigure, caption: "What the image shows." },` to the paper.

### ✏️ Any text on the site

1. Search all files for a few words of the text (**Ctrl + Shift + F** in VS Code).
2. Change the words. Leave the surrounding `<tags>` and `"quotes"` alone.
3. Save the file and check the page in your browser.

---

## 🚀 Publishing your changes

```mermaid
flowchart TD
    P1["✏️ Make your change"] --> P2["▶️ Check it at localhost:5173"]
    P2 --> P3["🧪 Run the checks<br/>npm test, then npm run build"]
    P3 --> P4["📦 In GitHub Desktop, switch to the<br/>staging branch, then Commit and Push"]
    P4 --> P5["⏳ Wait a few minutes"]
    P5 --> P6{"🧪 Staging<br/>looks right?"}
    P6 -- "No" --> P1
    P6 -- "Yes" --> P7["🙋 Ask a team lead to<br/>move it to main (the live site)"]
```

### ✅ Before you push: checklist

- [ ] The page looks right at **http://localhost:5173**
- [ ] I checked it on a **phone-sized** window too. Make the browser narrow, or press **F12** and click the 📱 icon.
- [ ] `npm test` says everything **passed**
- [ ] `npm run build` finished with `✓ built`. This updates the `build/` folder, which is saved in GitHub too.
- [ ] I'm on the **`staging`** branch, not `main`

---

## 🆘 Troubleshooting

| 😟 Problem | 🔧 Fix |
| --- | --- |
| `npm` is not recognised | Node.js isn't installed, or the terminal was open before you installed it. Close the terminal and open it again. |
| `npm ci` shows lots of red errors | Make sure you added `--legacy-peer-deps` at the end. |
| The page is blank or shows an error | Read the error in the terminal. It names the file and line. Usually it's a missing `,` `"` or `}`. |
| My change doesn't show in the browser | Save the file. Then hard-refresh with **Ctrl + Shift + R** (Mac: **Cmd + Shift + R**). |
| The staging site didn't update | Wait 5 minutes and hard-refresh. Check that you pushed to `staging`. |
| `Port 5173 is in use` | The site is already running in another terminal. Use that one, or close it first. |
| I broke something and want to undo | In GitHub Desktop, right-click the changed file and choose **Discard changes**. |

---

## 🛠️ For developers

<details>
<summary><b>Tech stack and commands</b> (click to open)</summary>

**Stack:** React 18 · Vite · React Router · React Bootstrap · Vitest · Biome · hosted on Netlify (SPA redirect in `public/_redirects`).

| Command | What it does |
| --- | --- |
| `npm ci --legacy-peer-deps` | Install exact dependency versions. The flag is needed because `react-gradient-progress` declares a React 16 peer dependency. |
| `npm start` | Start the dev server with live reload |
| `npm test` | Run the tests (Vitest) |
| `npm run lint` | Check code style (Biome) |
| `npm run build` | Make the production build in `build/`, which is tracked in Git |
| `npm run preview` | Serve the production build locally |

**Notes**
- Pages load lazily (`React.lazy` in `src/App.js`). While a page loads, a spinning-logo screen shows.
- Style tokens (colours, fonts, corners) are CSS variables at the top of `src/App.css`. See `CLAUDE.md` for the style rules.
- Bootstrap's CSS loads **after** `App.css`, so overriding Bootstrap needs a more specific selector.
- `src/components/Not Used/` holds old components that the site no longer uses.

</details>
