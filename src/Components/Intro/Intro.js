import React from "react";
import "./Intro.css";
import profilePic from "../../Images/profilePic.jpg";

export default function Intro() {
    return (
        <section id="intro" className="mainSection">
            <article className="aboutWindow">
                <header className="aboutWindowTitlebar">
                    <span>about me.txt</span>
                    <span className="aboutWindowControls" aria-hidden="true">
                        <span>_</span>
                        <span>□</span>
                        <span>×</span>
                    </span>
                </header>
                <div className="aboutWindowBody">
                    <div className="aboutContent">
                        <h2>Hi, I'm Kortney</h2>
                        <hr className="hRule" />
                        <p className="introContent">
                            I'm Kortney Foley, a Software Developer from
                            Halifax, NS, specializing in front-end development
                            with React, TypeScript and Next.js.
                        </p>
                        <p className="introContent">
                            I have experience building enterprise applications,
                            developing reusable component libraries and
                            creating accessible, high-performance web
                            experiences. With a background in full-stack
                            development, I'm passionate about building scalable,
                            maintainable software that balances technical
                            quality with thoughtful user experience.
                        </p>
                        <p className="introContent">
                            Thanks for stopping by! Below, you can explore my
                            projects, professional experience and the
                            technologies I use to bring ideas to life.
                        </p>
                    </div>
                    <img
                        className="aboutImage"
                        src={profilePic}
                        alt="Headshot of Kortney Foley"
                    />
                </div>
            </article>
        </section>
    );
}
