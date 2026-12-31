# Master Prompt for Google AI Studio (Build mode)

Attach your photo and `Akshayan_Master_CV.md`, then paste everything below.

---

Act as a senior frontend developer and product designer. Build my personal portfolio website using the attached CV and photo.

## Goal
Help recruiters understand within 10 seconds who I am, what I can build, and how to contact me. Target roles: software engineering intern, junior full-stack developer, AI engineer intern.

## Truth rules (most important)
- Use only facts from the attached CV. Do not invent projects, metrics, employers, testimonials, certificates, links or skill levels.
- Skip any field marked [ADD] or any bracketed note. Never show placeholder text. Hide empty sections.
- Do not show my phone number, A/L or O/L results, or CGPA.
- Label L.I.N.U.C.S. as "In progress" and describe my own component separately from the team's platform.

## Sections
1. Hero: name, title, one-line pitch, my photo, buttons "View projects" and "Contact me"
2. About: short, first person, plain English
3. Experience: timeline
4. Projects: cards with problem, my role, tech stack, and links only if provided. Feature L.I.N.U.C.S. first
5. Skills: grouped tags, no percentage bars
6. Education
7. Contact: email, LinkedIn, GitHub

## Design
- Clean, modern, minimal. Dark and light mode with a toggle
- One accent colour, one readable font, generous spacing
- Subtle animations only; respect reduced-motion settings
- Mobile first; must work well at 360px width
- Use my photo as provided. Crop to fit, but do not alter my face or generate a new image

## Technical
- React + TypeScript + Tailwind CSS
- Static site: no backend, database, login or AI API calls, and no API keys in the code
- Keep all content in one data file so I can edit it easily
- Semantic HTML, alt text, good contrast, keyboard navigation
- Page title, meta description and social preview tags
- Deployable for free on Vercel or GitHub Pages

## Process
Build the complete site in one go. Then list what information is still missing and give me short deployment steps.
