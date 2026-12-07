import React from "react";
import "./Projects.css";
import PokeBattle from "../../Images/pokemonBattle.png";
import Wave from "../../Images/wave.png";
import WizardHat from "../../Images/wizardHat.png";
import podcast from "../../Images/HUGELogo.png";
import PKMNCard from "../../Images/pokemoncard.png";

export default function Projects() {
    return (
        <section id="projects" className="projectsSection">
            <header className="projectsTitlebar">
                <h2 className="projectsTitle">PROJECTS/</h2>
                <span className="projectsWindowControls" aria-hidden="true">
                    <span>_</span>
                    <span>□</span>
                    <span>×</span>
                </span>
            </header>

            <div className="projectConsole">
                <p className="consoleCommand">
                    kortney@portfolio:~/projects$ ls -la --human-readable
                </p>
                <ul className="projectFiles" aria-label="Project directory">
                    <li><a href="#project-shorecast">SHORECAST/</a></li>
                    <li><a href="#project-first-run-wizard">FIRST_RUN_WIZARD/</a></li>
                    <li><a href="#project-hopped-up-east">HOPPED_UP_EAST/</a></li>
                    <li><a href="#project-pokemon-cards">POKEMON_CARD_DATABASE/</a></li>
                    <li><a href="#project-pokemon-battle">POKEMON_BATTLE/</a></li>
                </ul>
            </div>

            <ul className="projectsContainer">
                <li className="project" id="project-shorecast">
                    <div className="projectImageFrame">
                        <a href="https://webd3031-project-beachreport.vercel.app/">
                            <img
                                src={Wave}
                                alt="Shorecast wave logo"
                                className="icon"
                                loading="lazy"
                                decoding="async"
                                width="76"
                                height="76"
                            />
                        </a>
                    </div>
                    <a className="projectName" href="https://webd3031-project-beachreport.vercel.app/">
                        <h3>Shorecast - Nova Scotia's Beach Report</h3>
                    </a>
                    <p>
                        Capstone project for my Web Development program, built with two teammates using Agile. Users can view and submit beach condition reports, including water temperature and weather. Subscribers can access a beach map, and admins can view reports on beaches, users, and income.
                        <br />
                        Made with NextJS, TypeScript, Neon and Prisma. Hosted on Vercel.
                    </p>
                    <a className="projectLaunch" href="https://webd3031-project-beachreport.vercel.app/">
                        &gt; EXECUTE
                    </a>
                </li>

                <li className="project" id="project-first-run-wizard">
                    <div className="projectImageFrame">
                        <a href="https://github.com/kfoley123/FirstRunWiz/blob/main/README.md/">
                            <img
                                src={WizardHat}
                                alt="Wizard hat logo"
                                className="icon"
                                loading="lazy"
                                decoding="async"
                                width="76"
                                height="76"
                            />
                        </a>
                    </div>
                    <a className="projectName" href="https://github.com/kfoley123/FirstRunWiz/blob/main/README.md/">
                        <h3>First Run Wizard Demo</h3>
                    </a>
                    <p>
                        A mobile app showcasing some UI features that I built in
                        React Native. The user creates a new profile using a
                        First Run Wizard on the initial load of the app and
                        keeps the data in local storage. Existing users can log
                        back in to update their settings.
                        <br />
                        Made with React Native and TypeScript.
                    </p>
                    <a className="projectLaunch" href="https://github.com/kfoley123/FirstRunWiz/blob/main/README.md/">
                        &gt; EXECUTE
                    </a>
                </li>

                <li className="project" id="project-hopped-up-east">
                    <div className="projectImageFrame">
                        <a href="https://www.hoppedupeast.com/">
                            <img
                                src={podcast}
                                alt="Hopped Up Gaming East logo"
                                className="icon"
                                loading="lazy"
                                decoding="async"
                                width="76"
                                height="76"
                            />
                        </a>
                    </div>
                    <a className="projectName" href="https://www.hoppedupeast.com/">
                        <h3>Hopped Up Gaming: East Website</h3>
                    </a>
                    <p>
                        Website for the Hopped Up Gaming East Podcast. First
                        client project as freelancer for a local beer and video
                        game podcast group.
                        <br />
                        Made with React.
                    </p>
                    <a className="projectLaunch" href="https://www.hoppedupeast.com/">
                        &gt; EXECUTE
                    </a>
                </li>

                <li className="project" id="project-pokemon-cards">
                    <div className="projectImageFrame">
                        <a href="https://liveversion--gleeful-sprite-fe99aa.netlify.app/">
                            <img
                                src={PKMNCard}
                                alt="Line art of two Pokémon cards"
                                className="icon"
                                loading="lazy"
                                decoding="async"
                                width="76"
                                height="76"
                            />
                        </a>
                    </div>
                    <a className="projectName" href="https://liveversion--gleeful-sprite-fe99aa.netlify.app/">
                        <h3>Pokemon Card Database</h3>
                    </a>
                    <p>
                        Uses a SQLite database to store pokemon cards and a
                        Django REST API to access/modify them. Users can log in
                        to view all cards, filter for specific types and save
                        their own collections.
                        <br />
                        Made with React, SQlite and Django.
                    </p>
                    <a className="projectLaunch" href="https://liveversion--gleeful-sprite-fe99aa.netlify.app/">
                        &gt; EXECUTE
                    </a>
                </li>

                <li className="project" id="project-pokemon-battle">
                    <div className="projectImageFrame">
                        <a href="https://pokemon-battle.kortney.site">
                            <img
                                src={PokeBattle}
                                alt="Poké Ball line art"
                                className="icon"
                                loading="lazy"
                                decoding="async"
                                width="76"
                                height="76"
                            />
                        </a>
                    </div>
                    <a className="projectName" href="https://pokemon-battle.kortney.site">
                        <h3>Pokemon Battle</h3>
                    </a>
                    <p>
                        Simulates a pokemon battle from a gameboy-style game.
                        Selects a random pokemon for each player and opponents
                        attacks are chosen randomly too! Battle until one player
                        is KO-ed!
                        <br />
                        Made with React.
                    </p>
                    <a className="projectLaunch" href="https://pokemon-battle.kortney.site">
                        &gt; EXECUTE
                    </a>
                </li>
            </ul>

            <div className="buttonContainer">
                <a className="moreProjectsLink" href="https://github.com/kfoley123">
                    OPEN GITHUB PROFILE
                </a>
            </div>
        </section>
    );
}
