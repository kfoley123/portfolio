import React from "react";
import { createRoot } from "react-dom/client";
import { act } from "react-dom/test-utils";
import App from "./App";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("portfolio", () => {
    let container;
    let root;

    beforeEach(() => {
        container = document.createElement("div");
        document.body.appendChild(container);
        root = createRoot(container);
        act(() => {
            root.render(<App />);
        });
    });

    afterEach(() => {
        act(() => {
            root.unmount();
        });
        container.remove();
    });

    it("connects every navigation link to a page section", () => {
        const links = Array.from(container.querySelectorAll(".navList a"));

        expect(links.map((link) => link.getAttribute("href"))).toEqual([
            "#intro",
            "#projects",
            "#skills",
            "#resume",
            "#contact",
        ]);
        links.forEach((link) => {
            expect(container.querySelector(link.getAttribute("href"))).not.toBeNull();
        });
    });

    it("connects every project directory entry to its project card", () => {
        const links = Array.from(container.querySelectorAll(".projectFiles a"));

        expect(links).toHaveLength(5);
        links.forEach((link) => {
            expect(container.querySelector(link.getAttribute("href"))).not.toBeNull();
        });
    });

    it("shows skill categories and their full lists without disclosures", () => {
        expect(container.querySelector(".skillsTitle").textContent).toBe("TECHNICAL SKILLS");
        expect(container.querySelectorAll(".skillGroup")).toHaveLength(7);
        expect(container.querySelector(".skillGroup").querySelectorAll("li")).toHaveLength(8);
        expect(container.querySelector(".skillsSection details")).toBeNull();
        expect(container.textContent).toContain("Agile/Scrum");
    });

    it("collapses work-experience bullets after the first three", () => {
        const experienceEntries = Array.from(
            container.querySelectorAll(".experienceEntry")
        );
        const ibmEntry = experienceEntries.find((entry) =>
            entry.querySelector("h3").textContent.startsWith("IBM")
        );
        const details = ibmEntry.querySelector("details");

        expect(ibmEntry.querySelector(".resumeBullets").children).toHaveLength(3);
        expect(details.open).toBe(false);
        expect(details.querySelectorAll("li")).toHaveLength(5);

        details.open = true;
        expect(details.open).toBe(true);

        const shortRole = experienceEntries.find((entry) =>
            entry.textContent.includes("May 2024 – August 2024")
        );
        expect(shortRole.querySelector("details")).toBeNull();
    });

    it("links the resume download button to the named PDF file", () => {
        const downloadLink = container.querySelector(".resumeDownload a");

        expect(downloadLink.getAttribute("href")).toBe("/resume.pdf");
        expect(downloadLink.getAttribute("download")).toBe(
            "Kortney-Foley-Resume.pdf"
        );
    });

    it("provides direct LinkedIn, GitHub, and email contact links", () => {
        const links = Array.from(container.querySelectorAll(".contactCard"));

        expect(links.map((link) => link.getAttribute("href"))).toEqual([
            "https://www.linkedin.com/in/kortney-foley/",
            "https://github.com/kfoley123",
            "mailto:kortney_foley@hotmail.com",
        ]);
    });
});
