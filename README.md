# 🌐 Ravi Bhosale — Developer Portfolio

<p align="center">
  <strong>Think. Design. Build. Ship.</strong>
  <br />
  A creative digital space where engineering meets design.
</p>

<p align="center">
  <a href="https://ravi-portfolio-two-sigma.vercel.app/">🌍 Live Portfolio</a> •
  <a href="https://github.com/RAVIxTREME">💻 GitHub</a> •
  <a href="https://www.linkedin.com/in/ravi-bhosale-a6291a393">🔗 LinkedIn</a> •
  <a href="https://leetcode.com/u/YpcNNHCeup/">⚡ LeetCode</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.4.3-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19.2.8-20232A?style=for-the-badge&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel" alt="Vercel" />
</p>

---

## 📌 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Resume Generation](#-resume-generation)
- [Available Scripts](#-available-scripts)
- [Deployment](#-deployment)
- [About Me](#-about-me)
- [License](#-license)

---

## 🚀 About the Project

This is my personal developer portfolio, built to showcase my technical journey, projects, skills, experience, and certifications.

The portfolio combines modern web technologies with interactive design elements to create a responsive and engaging experience.

It is more than a collection of projects — it represents my learning journey, creativity, and passion for building technology.

## ✨ Features

### 🎨 Interface & Experience
- Animated day-to-night hero section.
- Responsive layout for desktop, tablet, and mobile.
- Dark and light theme support.
- Smooth transitions and reveal animations.
- Interactive navigation and live clock.
- Custom visual elements and ambient effects.

### 🧩 Interactive Components
- Command palette with `Ctrl + K` / `⌘ + K` shortcut.
- Interactive terminal experience.
- Technology stack showcase.
- Draggable and interactive project cards.
- Experience timeline.
- Certificate gallery.

### 🔗 GitHub Integration
- GitHub contribution graph.
- Recently updated repositories.
- GitHub data integration using the GitHub REST API.

### 📄 Resume & Contact
- Dedicated resume page.
- Dynamic resume PDF download.
- PDF parsing and structured JSON generation.
- Contact and social profile links.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework |
| React 19 | UI development |
| TypeScript | Type-safe development |
| JavaScript | Application logic |
| CSS3 | Styling and animations |
| Simple Icons | Technology brand icons |
| GitHub REST API | GitHub data integration |
| PDF.js | Resume PDF parsing |
| Vercel Analytics | Website analytics |
| ESLint 9 | Code quality |
| Vercel | Deployment platform |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
PORTFOLIO-RAVI/
│
├── .github/
│   └── FUNDING.yml
│
├── app/
│   ├── resume/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── icon.png
│   └── apple-icon.png
│
├── components/
│   ├── Avatar.tsx
│   ├── CaseStudy.tsx
│   ├── CertificateGallery.tsx
│   ├── Certificates.tsx
│   ├── CommandPalette.tsx
│   ├── Connect.tsx
│   ├── ContactReveal.tsx
│   ├── DragChip.tsx
│   ├── Eyes.tsx
│   ├── GithubGraph.tsx
│   ├── Globe.tsx
│   ├── IdCard.tsx
│   ├── LiveClock.tsx
│   ├── Nav.tsx
│   ├── PosterCard.tsx
│   ├── ResumeDoc.tsx
│   ├── ResumeFit.tsx
│   ├── Reveals.tsx
│   ├── RightNow.tsx
│   ├── Robot.tsx
│   ├── Services.tsx
│   ├── SkyAmbient.tsx
│   ├── SkyHero.tsx
│   ├── StackBento.tsx
│   ├── ThemeToggle.tsx
│   ├── Timeline.tsx
│   ├── TimelineProgress.tsx
│   └── icons.tsx
│
├── docs/
├── lib/
│   ├── content.ts
│   ├── github.ts
│   ├── resume.ts
│   └── resume.generated.json
│
├── public/
│
├── scripts/
│   └── parse-resume.mjs
│
├── .gitignore
├── LICENSE
├── README.md
├── SECURITY.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

## ⚙️ Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/RAVIxTREME/PORTFOLIO-RAVI.git
```

### 2. Navigate to the project

```bash
cd PORTFOLIO-RAVI
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔐 Environment Variables

The project supports an optional GitHub personal access token to increase the GitHub API rate limit.

Create a `.env.local` file in the root directory:

```env
GITHUB_TOKEN=your_github_token
```

Keep your token private. Never commit `.env.local` or expose your token in client-side code.

## 📄 Resume Generation

The project includes a resume parsing utility.

The script:

1. Finds the newest PDF file in the `public/` directory.
2. Extracts text using PDF.js.
3. Generates structured resume data.
4. Writes the generated data to `lib/resume.generated.json`.

Run the parser:

```bash
npm run resume
```

If parsing fails, the script is designed to preserve the previously generated JSON and display a warning.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint checks |
| `npm run resume` | Generates structured resume data |

## 🌍 Deployment

The portfolio is deployed on Vercel.

**Live Website:** [ravi-portfolio-two-sigma.vercel.app](https://ravi-portfolio-two-sigma.vercel.app/)

For deployment or reuse of the source code, please follow the permissions stated in the repository's license.

## 👨‍💻 About Me

Hi! I'm **Ravi Bhosale**, an aspiring AI Engineer from Maharashtra, India.

I'm currently pursuing a Diploma in Artificial Intelligence & Machine Learning and exploring the intersection of software development and artificial intelligence.

### Interests
- Python and programming.
- Artificial Intelligence and Machine Learning.
- Full-stack web development.
- React and Next.js.
- Django and MySQL.
- Building practical projects and experimenting with new technologies.

### Current Focus

- Strengthening my Python and AI/ML foundations.
- Developing practical software projects.
- Exploring full-stack development.
- Improving problem-solving and development skills.

### Connect With Me

<p>
  <a href="https://github.com/RAVIxTREME">GitHub</a> •
  <a href="https://www.linkedin.com/in/ravi-bhosale-a6291a393">LinkedIn</a> •
  <a href="https://leetcode.com/u/YpcNNHCeup/">LeetCode</a> •
  <a href="https://ravi-portfolio-two-sigma.vercel.app/">Portfolio</a>
</p>

📧 **Email:** ravixtreme.dev@proton.me

## 📜 License

Copyright © 2026 Ravi Bhosale.

This project is protected under the **All Rights Reserved** license. Please read the [LICENSE](LICENSE) file before copying, modifying, distributing, or reusing any part of this project.

---

<p align="center">
  <strong>Building with Python, exploring AI, and turning ideas into reality.</strong>
  <br />
  <sub>Still learning after dark. 🌙</sub>
</p>
