import React from "react";
import "./Footer.css";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="contactFooter">
            <section id="contact" className="contactSection" aria-labelledby="contactTitle">
                <header className="contactTitlebar">
                    <span>CONTACT.MSG</span>
                    <span className="contactWindowControls" aria-hidden="true">
                        <span>_</span>
                        <span>□</span>
                        <span>×</span>
                    </span>
                </header>

                <div className="contactContent">
                    <h2 id="contactTitle">COMM_LINK.PROTO</h2>
                    <p className="contactPrompt">
                        Establish a connection using one of the links below.
                    </p>

                    <p className="contactThankYou">
                        Wow! You made it to the bottom! Thanks so much for taking the time to peruse my portfolio site. If you have any questions or follow-up feel free to reach out.
                    </p>

                    <ul className="contactCards">
                        <li>
                            <a
                                className="contactCard"
                                href="https://www.linkedin.com/in/kortney-foley/"
                            >
                                <i className="devicon-linkedin-plain" aria-hidden="true"></i>
                                <strong>LinkedIn</strong>
                                <span>Professional profile</span>
                                <span className="contactAction">CONNECT &gt;</span>
                            </a>
                        </li>
                        <li>
                            <a
                                className="contactCard"
                                href="https://github.com/kfoley123"
                            >
                                <i className="devicon-github-original" aria-hidden="true"></i>
                                <strong>GitHub</strong>
                                <span>github.com/kfoley123</span>
                                <span className="contactAction">CONNECT &gt;</span>
                            </a>
                        </li>
                        <li>
                            <a
                                className="contactCard"
                                href="mailto:kortney_foley@hotmail.com"
                            >
                                <span
                                    className="emailIcon"
                                    aria-hidden="true"
                                ></span>
                                <strong>Email</strong>
                                <span>kortney_foley@hotmail.com</span>
                                <span className="contactAction">SEND MESSAGE &gt;</span>
                            </a>
                        </li>
                    </ul>
                </div>
            </section>

            <p className="contactCopyright">Copyright © {year} Kortney Foley</p>
        </footer>
    );
}
