
import { Link } from "react-router-dom";

import { arrow } from "../assets/icons";

const HomeInfo = ({ currentStage }) => {
  // Blue information box
  const blueBox =
    "bg-blue-600 text-white rounded-lg p-6 mx-5 -translate-y-22 shadow-lg";

  // Common button style
  const buttonStyle =
    "inline-flex items-center justify-center gap-3 bg-white text-blue-600 font-semibold px-6 py-3 mt-5 rounded-lg shadow-md hover:bg-blue-800 hover:text-white transition-all duration-300";

  // Stage 1: Introduction
  if (currentStage === 1)
    return (
      <h1
        className={`${blueBox} sm:text-xl sm:leading-snug text-center py-4 px-8`}
      >
        Hi, I'm
        <span className="font-semibold mx-2 text-white">
          Vikram Sardiwal
        </span>
        👋
        <br />
        A Full Stack Developer from Rajasthan, India 🇮🇳
      </h1>
    );

  // Stage 2: Skills
  if (currentStage === 2) {
    return (
      <div className={`info-box ${blueBox}`}>
        <p className="font-medium sm:text-xl text-center text-white">
          Skilled in React, JavaScript, Node.js and MongoDB.
          <br />
          Always learning and building new things.
        </p>

        <Link to="/about" className={buttonStyle}>
          About Me
          <img src={arrow} alt="arrow" className="w-4 h-4 object-contain" />
        </Link>
      </div>
    );
  }

  // Stage 3: Projects
  if (currentStage === 3) {
    return (
      <div className={`info-box ${blueBox}`}>
        <p className="font-medium text-center sm:text-xl text-white">
          Built full-stack projects using the MERN stack.
          <br />
          Want to explore my work?
        </p>

        <Link to="/projects" className={buttonStyle}>
          View Projects
          <img src={arrow} alt="arrow" className="w-4 h-4 object-contain" />
        </Link>
      </div>
    );
  }

  // Stage 4: Contact
  if (currentStage === 4) {
    return (
      <div className={`info-box ${blueBox}`}>
        <p className="font-medium sm:text-xl text-center text-white">
          Looking for a dedicated Full Stack Developer?
          <br />
          Let's build something amazing together!
        </p>

        <Link to="/contact" className={buttonStyle}>
          Contact Me
          <img src={arrow} alt="arrow" className="w-4 h-4 object-contain" />
        </Link>
      </div>
    );
  }

  return null;
};

export default HomeInfo;
