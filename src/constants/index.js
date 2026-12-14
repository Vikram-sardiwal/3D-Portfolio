
import {
  contact,
  css,
  express,
  git,
  github,
  html,
  javascript,
  linkedin,
  mongodb,
  nodejs,
  react,
  tailwindcss,
} from "../assets/icons";

// Skills
export const skills = [
  { imageUrl: html, name: "HTML", type: "Frontend" },
  { imageUrl: css, name: "CSS", type: "Frontend" },
  { imageUrl: javascript, name: "JavaScript", type: "Frontend" },
  { imageUrl: react, name: "React.js", type: "Frontend" },
  { imageUrl: tailwindcss, name: "Tailwind CSS", type: "Frontend" },
  { imageUrl: nodejs, name: "Node.js", type: "Backend" },
  { imageUrl: express, name: "Express.js", type: "Backend" },
  { imageUrl: mongodb, name: "MongoDB", type: "Database" },
  { imageUrl: git, name: "Git", type: "Version Control" },
  { imageUrl: github, name: "GitHub", type: "Version Control" },
];

// Education, Training and Projects Journey
export const experiences = [
  {
    title: "Bachelor of Computer Applications",
    company_name: "Graduation",
    icon: html,
    iconBg: "#accbe1",
    date: "2025",
    points: [
      "Completed Bachelor of Computer Applications (BCA) in 2025.",
      "Learned programming fundamentals, database management and computer applications.",
      "Developed an interest in web development and software engineering.",
    ],
  },
  {
    title: "Full Stack Web Developer Training",
    company_name: "Kodu Institute",
    icon: react,
    iconBg: "#fbc3bc",
    date: "1 Year Course",
    points: [
      "Completed one year of Full Stack Web Development training.",
      "Learned HTML, CSS, JavaScript, React.js and Tailwind CSS.",
      "Worked with Node.js, Express.js, MongoDB and MySQL.",
      "Practiced building frontend and backend applications.",
    ],
  },
  {
    title: "EliteMart - MERN Stack E-commerce",
    company_name: "Personal Project",
    icon: mongodb,
    iconBg: "#b7e4c7",
    date: "Personal Project",
    points: [
      "Built a full-stack e-commerce application using MongoDB, Express.js, React.js and Node.js.",
      "Implemented user authentication, cart, wishlist and order management.",
      "Created an admin dashboard for product management.",
      "Integrated an AI chatbot using Google Gemini.",
    ],
  },
  {
    title: "Joineazy Assignment Dashboard",
    company_name: "Personal Project",
    icon: javascript,
    iconBg: "#a2d2ff",
    date: "Personal Project",
    points: [
      "Developed a responsive assignment management dashboard using React.js and Tailwind CSS.",
      "Implemented Student and Professor roles.",
      "Added assignment creation, editing, deletion and submission features.",
      "Implemented authentication and session management using localStorage.",
    ],
  },
  {
    title: "3D Developer Portfolio",
    company_name: "Personal Project",
    icon: react,
    iconBg: "#d8c4f1",
    date: "Currently Building",
    points: [
      "Building an interactive 3D portfolio using React.js and Three.js.",
      "Using React Three Fiber and Drei for 3D models and animations.",
      "Implementing a contact form using EmailJS.",
      "Creating a responsive portfolio to showcase my skills and projects.",
    ],
  },
  {
    title: "Zerodha Clone",
    company_name: "Personal Project",
    icon: javascript,
    iconBg: "#f9d976",
    date: "Currently Building",
    points: [
      "Currently developing a Zerodha-inspired stock trading platform clone.",
      "Working on the frontend design and responsive user interface.",
      "Building trading dashboard features and improving my development skills.",
    ],
  },
];

// Social Links
export const socialLinks = [
  {
    name: "Contact",
    iconUrl: contact,
    link: "/contact",
  },
  {
    name: "GitHub",
    iconUrl: github,
    link: "https://github.com/Vikram-sardiwal",
  },
  {
    name: "LinkedIn",
    iconUrl: linkedin,
    link: "https://www.linkedin.com/",
  },
];

// Projects
export const projects = [
  {
    iconUrl: mongodb,
    theme: "btn-back-green",
    name: "EliteMart - MERN E-commerce",
    description:
      "A full-stack e-commerce application featuring authentication, product management, shopping cart, wishlist, order management, admin dashboard and an AI chatbot powered by Google Gemini.",
    link: "https://github.com/Vikram-sardiwal/EliteMart",
  },
  {
    iconUrl: react,
    theme: "btn-back-blue",
    name: "Joineazy Assignment Dashboard",
    description:
      "A responsive assignment management dashboard with Student and Professor roles, authentication, assignment management, group management and submission features.",
    link: "https://github.com/Vikram-sardiwal/Joineazy-Assignment-Dashboard",
  },
  {
    iconUrl: javascript,
    theme: "btn-back-pink",
    name: "3D Developer Portfolio",
    description:
      "An interactive 3D portfolio built with React, Three.js and React Three Fiber, featuring animated 3D models, skills, projects and an EmailJS contact form.",
    link: "https://github.com/Vikram-sardiwal",
  },
  {
    iconUrl: javascript,
    theme: "btn-back-yellow",
    name: "Zerodha Clone",
    description:
      "Currently building a Zerodha-inspired stock trading platform clone. Working on the frontend, responsive UI and trading dashboard features.",
    link: "https://github.com/Vikram-sardiwal",
  },
];
