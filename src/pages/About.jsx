
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import CTA from "../components/CTA";
import { skills } from "../constants";

import "react-vertical-timeline-component/style.min.css";

const journey = [
  {
    title: "Bachelor of Computer Applications (BCA)",
    company_name: "Graduation",
    date: "2025",
    iconBg: "#accbe1",
    iconText: "BCA",
    points: [
      "Completed my Bachelor of Computer Applications in 2025.",
      "Learned programming fundamentals, databases, and computer applications.",
      "Developed an interest in web development and software engineering.",
    ],
  },
  {
    title: "Full Stack Web Development",
    company_name: "Kodu Institute",
    date: "1 Year Training",
    iconBg: "#fbc3bc",
    iconText: "FS",
    points: [
      "Completed one year of Full Stack Web Development training.",
      "Learned HTML, CSS, JavaScript, React, and Tailwind CSS.",
      "Worked with Node.js, Express.js, MongoDB, and MySQL.",
      "Built practical projects using frontend and backend technologies.",
    ],
  },
  {
    title: "EliteMart - MERN Stack E-commerce",
    company_name: "Personal Project",
    date: "Personal Project",
    iconBg: "#b7e4c7",
    iconText: "EM",
    points: [
      "Developed a full-stack e-commerce application using MongoDB, Express.js, React, and Node.js.",
      "Implemented user authentication, cart, wishlist, and order management.",
      "Created admin dashboard and product management features.",
      "Integrated an AI chatbot using Google Gemini.",
    ],
  },
  {
    title: "Joineazy Assignment Dashboard",
    company_name: "Personal Project",
    date: "Personal Project",
    iconBg: "#d8c4f1",
    iconText: "JD",
    points: [
      "Developed a responsive assignment management dashboard using React and Tailwind CSS.",
      "Implemented student and professor roles.",
      "Added assignment creation, editing, deletion, and submission features.",
      "Used localStorage for authentication and session management.",
    ],
  },
  {
    title: "Zerodha Clone",
    company_name: "Personal Project",
    date: "Currently Building",
    iconBg: "#f9d976",
    iconText: "ZC",
    points: [
      "Currently developing a Zerodha-inspired stock trading platform clone.",
      "Working on the frontend design and responsive user interface.",
      "Building trading dashboard features.",
      "Improving my frontend development and problem-solving skills.",
    ],
  },
];

const About = () => {
  return (
    <section className="max-container">
      {/* Introduction */}
      <h1 className="head-text">
        Hello, I'm{" "}
        <span className="blue-gradient_text font-semibold drop-shadow">
          Vikram Sardiwal
        </span>{" "}
        👋
      </h1>

      <div className="mt-5 flex flex-col gap-3 text-slate-500">
        <p>
          I'm a passionate Full Stack Web Developer from Rajasthan, India.
          I completed my BCA in 2025 and a one-year Full Stack Web Development
          course from Kodu Institute. I enjoy building responsive,
          user-friendly web applications and learning new technologies.
          I'm currently looking for an opportunity to start my career
          as a Full Stack Developer.
        </p>
      </div>

      {/* Skills */}
      <div className="py-10 flex flex-col">
        <h3 className="subhead-text">My Skills</h3>

        <div className="mt-16 flex flex-wrap gap-12">
          {skills.map((skill) => (
            <div
              className="block-container w-20 h-20"
              key={skill.name}
            >
              <div className="btn-back rounded-xl" />

              <div className="btn-front rounded-xl flex justify-center items-center">
                <img
                  src={skill.imageUrl}
                  alt={skill.name}
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education and Projects */}
      <div className="py-16">
        <h3 className="subhead-text">My Journey</h3>

        <div className="mt-5 flex flex-col gap-3 text-slate-500">
          <p>
            Here's my journey through education, full-stack development
            training, and the projects I've built while improving my skills.
          </p>
        </div>

        <div className="mt-12 flex">
          <VerticalTimeline>
            {journey.map((item, index) => (
              <VerticalTimelineElement
                key={item.title}
                date={item.date}
                iconStyle={{
                  background: item.iconBg,
                  color: "#fff",
                }}
                icon={
                  <div className="flex justify-center items-center w-full h-full">
                    <span className="text-sm font-bold text-slate-800">
                      {item.iconText}
                    </span>
                  </div>
                }
                contentStyle={{
                  background: "#ffffff",
                  color: "#000000",
                  borderBottom: `8px solid ${item.iconBg}`,
                  borderRadius: "12px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                }}
              >
                <div>
                  <h3 className="text-black text-xl font-poppins font-semibold">
                    {item.title}
                  </h3>

                  <p
                    className="text-black-500 font-medium text-base"
                    style={{ margin: 0 }}
                  >
                    {item.company_name}
                  </p>
                </div>

                <ul className="my-5 list-disc ml-5 space-y-2">
                  {item.points.map((point, pointIndex) => (
                    <li
                      key={`journey-${index}-${pointIndex}`}
                      className="text-black-500/50 font-normal pl-1 text-sm"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>
      </div>

      <hr className="border-slate-200" />

      {/* Call To Action */}
      <CTA />
    </section>
  );
};

export default About;
