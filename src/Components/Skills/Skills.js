import React from "react";
import "./Skills.css";

const skillGroups = [
    {
        title: "Front-End",
        skills: [
            "React",
            "TypeScript (strict mode)",
            "Next.js (App Router)",
            "JavaScript",
            "Redux",
            "React Native",
            "HTML5",
            "CSS3",
        ],
    },
    {
        title: "UI & Architecture",
        skills: [
            "Shared component libraries",
            "Component API design",
            "Component variants",
            "Microfrontends",
            "Tailwind CSS",
            "SCSS/Sass",
            "Figma",
            "Responsive design",
        ],
    },
    {
        title: "CMS & APIs",
        skills: [
            "Headless CMS",
            "WordPress",
            "REST APIs",
            "React Server and Client Components",
            "Server-side/static rendering",
        ],
    },
    {
        title: "Quality & Performance",
        skills: [
            "WCAG 2.1 AA",
            "Semantic HTML",
            "Playwright",
            "Component and end-to-end (E2E) testing",
            "Automated accessibility testing",
            "Lighthouse",
            "Image optimization",
        ],
    },
    {
        title: "AI & Security",
        skills: [
            "Claude",
            "Claude Code",
            "Devin AI",
            "GitHub Copilot",
            "Security reviews",
            "Dependency vulnerabilities",
            "Secrets management",
        ],
    },
    {
        title: "Tools & Platforms",
        skills: [
            "Git",
            "GitHub",
            "Bitbucket",
            "Docker",
            "Vercel",
            "Netlify",
            "GitHub Actions",
            "Jira",
            "AWS Amplify",
            "CI/CD",
            "Agile/Scrum",
        ],
    },
    {
        title: "Additional Technologies",
        skills: ["Python", "PHP", "ASP.NET", "SQL", "Twig/Timber", "Gulp"],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="skillsSection">
            <div className="skillsWindow">
                <header className="skillsTitlebar">
                    <span>C:\USERS\KORTNEY\SKILLS.DAT</span>
                    <span className="skillsWindowControls" aria-hidden="true">
                        <span>_</span>
                        <span>□</span>
                        <span>×</span>
                    </span>
                </header>
                <div className="skillsContent">
                    <h2 className="skillsTitle">TECHNICAL SKILLS</h2>
                    <div className="skillsGrid">
                        {skillGroups.map((group) => {
                            const headingId = `skill-${group.title
                                .toLowerCase()
                                .replace(/[^a-z0-9]+/g, "-")}`;

                            return (
                                <section
                                    className="skillGroup"
                                    key={group.title}
                                    aria-labelledby={headingId}
                                >
                                    <h3 id={headingId}>{group.title}</h3>
                                    <ul>
                                        {group.skills.map((skill) => (
                                            <li key={skill}>{skill}</li>
                                        ))}
                                    </ul>
                                </section>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
