import React from "react";
import "./Resume.css";

const experience = [
    {
        company: "IBM",
        role: "UI Developer – React",
        location: "Halifax, NS",
        dates: "January 2026 – Present",
        bullets: [
            "Develop production React and Redux features for an enterprise fintech platform using TypeScript strict mode; modernize legacy Python and ASP.NET applications into React-based microfrontends.",
            "Contribute to a centralized shared component library, building and extending reusable components and improving component APIs, typing and maintainability.",
            "Build configurable, API-driven responsive cards, data tables and navigation menus with design variants to maximize code reuse and reduce application-specific customization.",
            "Define TypeScript interfaces for API responses and build resilient components that handle missing or unexpected data.",
            "Translate Figma designs into responsive interfaces using React, TypeScript and Tailwind CSS.",
            "Implement WCAG 2.1 AA requirements using semantic HTML; write isolated component tests, Playwright end-to-end and functional tests, and automated accessibility checks.",
            "Use Claude Code, Devin AI and GitHub Copilot for development, test generation, refactoring and troubleshooting; review and validate AI-generated code.",
            "Participate in security reviews, address dependency vulnerabilities and securely manage secrets and environment variables.",
        ],
    },
    {
        company: "RESULTA",
        role: "Software Development Intern",
        location: "Halifax, NS",
        dates: "May 2025 – August 2025",
        bullets: [
            "Contributed to headless CMS-driven marketing websites using React, Next.js and the App Router.",
            "Worked with React Server Components, Client Components and server-side or static rendering approaches for content-driven web experiences.",
            "Developed and optimized responsive marketing websites using WordPress, PHP, Twig/Timber, SCSS and Gulp.",
            "Optimized images and front-end code using image-loading and responsive delivery techniques to meet Lighthouse performance audit requirements.",
            "Modernized legacy websites using contemporary WordPress frameworks, improving responsive design, user experience and search engine optimization (SEO).",
            "Authored and improved Next.js technical documentation and onboarding resources to help new hires understand the application and development workflows.",
            "Led a cross-department initiative, interviewing department leaders and delivering actionable recommendations to improve collaboration.",
        ],
    },
    {
        company: "RESULTA",
        role: "Software Development Intern",
        location: "Halifax, NS",
        dates: "May 2024 – August 2024",
        bullets: [
            "Developed and optimized responsive WordPress websites using PHP, Twig/Timber, Sass and Docker.",
            "Contributed to Agile feature delivery, sprint and PI planning using Jira and Bitbucket.",
            "Co-developed and presented a hackathon prototype that progressed into development and deployment on the live website.",
        ],
    },
    {
        company: "FREELANCE",
        role: "App Developer – Private Client",
        location: "Halifax, NS",
        dates: "March 2023 – July 2023",
        bullets: [
            "Designed and developed cross-platform mobile interfaces for iOS and Android using React Native and TypeScript.",
            "Translated client requirements into functional interfaces and integrated AWS Amplify backend services using iterative Agile development.",
        ],
    },
    {
        company: "FREELANCE",
        role: "Web Developer – Hopped Up Gaming: East",
        location: "Halifax, NS",
        dates: "November 2022 – February 2023",
        bullets: [
            "Redesigned, developed and deployed a responsive React website for a podcast.",
            "Integrated XML RSS feeds to dynamically display and play episodes; managed Git version control and Netlify CI/CD deployment.",
        ],
    },
];

const education = [
    {
        program: "IT Web Programming",
        institution: "Nova Scotia Community College",
        dates: "2023–2025",
        detail: "Graduated with Honours (98.6% average)",
    },
    {
        program: "Bachelor of Arts – Sustainability and Biology Double Major",
        institution: "University of King’s College / Dalhousie University",
        dates: "2013–2017",
    },
];

export default function Resume() {
    return (
        <section id="resume" className="resumeSection">
            <div className="resumeWindow">
                <header className="resumeTitlebar">
                    <span>C:\USERS\KORTNEY\RESUME.DOC</span>
                    <span className="resumeWindowControls" aria-hidden="true">
                        <span>_</span>
                        <span>□</span>
                        <span>×</span>
                    </span>
                </header>

                <div className="resumeContent">
                    <div className="resumeDownload">
                        <a href="/resume.pdf" download="Kortney-Foley-Resume.pdf">
                            ↓ DOWNLOAD_RESUME.PDF
                        </a>
                    </div>

                    <section className="resumeBlock" aria-labelledby="workExperienceTitle">
                        <h2 id="workExperienceTitle" className="resumeBlockTitle">
                            [ WORK EXPERIENCE ]
                        </h2>
                        <ol className="experienceList">
                            {experience.map((job) => {
                                const visibleBullets = job.bullets.slice(0, 3);
                                const extraBullets = job.bullets.slice(3);

                                return (
                                    <li className="experienceEntry" key={`${job.company}-${job.role}-${job.dates}`}>
                                        <div className="experienceHeading">
                                            <div>
                                                <h3>{job.company} | {job.role}</h3>
                                                <p className="experienceLocation">{job.location}</p>
                                            </div>
                                            <span className="experienceDates">{job.dates}</span>
                                        </div>
                                        <ul className="resumeBullets">
                                            {visibleBullets.map((bullet) => (
                                                <li key={bullet}>{bullet}</li>
                                            ))}
                                        </ul>
                                        {extraBullets.length > 0 && (
                                            <details className="resumeMore">
                                                <summary>
                                                    <span className="resumeSeeMore">SEE MORE</span>
                                                    <span className="resumeSeeLess">SEE LESS</span>
                                                </summary>
                                                <ul className="resumeBullets">
                                                    {extraBullets.map((bullet) => (
                                                        <li key={bullet}>{bullet}</li>
                                                    ))}
                                                </ul>
                                            </details>
                                        )}
                                    </li>
                                );
                            })}
                        </ol>
                    </section>

                    <section className="resumeBlock educationBlock" aria-labelledby="educationTitle">
                        <h2 id="educationTitle" className="resumeBlockTitle">
                            [ EDUCATION ]
                        </h2>
                        <ul className="educationList">
                            {education.map((item) => (
                                <li className="educationEntry" key={item.program}>
                                    <span className="educationDates">{item.dates}</span>
                                    <h3>{item.program}</h3>
                                    <p>{item.institution}</p>
                                    {item.detail && <p className="educationDetail">{item.detail}</p>}
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </div>
        </section>
    );
}
