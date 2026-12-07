import React from "react";
import Nav from "./Components/Nav/Nav";
import Intro from "./Components/Intro/Intro";
import Projects from "./Components/Projects/Projects";
import Skills from "./Components/Skills/Skills";
import Resume from "./Components/Resume/Resume";
import Footer from "./Components/Footer/Footer";

function App() {
    return (
        <>
            <div className="contentWrapper">
                <Nav />
                <main className="mainContent">
                    <Intro />
                    <Projects />
                    <Skills />
                    <Resume />
                    <Footer />
                </main>
            </div>
        </>
    );
}
//TODO: note for test

export default App;
