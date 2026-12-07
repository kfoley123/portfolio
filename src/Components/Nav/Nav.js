import React from "react";
import "./Nav.css";
import Scrollspy from "react-scrollspy";

export default function Nav() {
    return (
        <nav className="nav" aria-label="Portfolio sections">
            <h2 className="navHeading">[ NAVIGATION ]</h2>
            <Scrollspy
                offset={-100}
                className="navList"
                items={["intro", "projects", "skills", "resume", "contact"]}
                currentClassName="clicked"
            >
                <li>
                    <a href="#intro">ABOUT_ME.TXT</a>
                </li>
                <li>
                    <a href="#projects">PROJECTS/</a>
                </li>
                <li>
                    <a href="#skills">SKILLS.DAT</a>
                </li>
                <li>
                    <a href="#resume">RESUME.DOC</a>
                </li>
                <li>
                    <a href="#contact">CONTACT.MSG</a>
                </li>
            </Scrollspy>
        </nav>
    );
}
