import { useState } from "react";
import emailjs from "@emailjs/browser";
import ashikProfile from "./assets/profile/ashik-profile.png";
import certificate1 from "./assets/certificates/certificate1.png";
import certificate2 from "./assets/certificates/certificate2.png";
import certificate3 from "./assets/certificates/certificate3.png";
import certificate4 from "./assets/certificates/certificate4.png";
import certificate5 from "./assets/certificates/certificate5.png";
import certificate6 from "./assets/certificates/certificate6.png";
import certificate7 from "./assets/certificates/certificate7.png";
import certificate8 from "./assets/certificates/certificate8.png";
import certificate9 from "./assets/certificates/certificate9.png";

import {
  UserRound,
  FolderOpen,
  Sparkles,
  BriefcaseBusiness,
  Mail,
  FileText,
  ArrowRight,
  Code2,
  Cpu,
  Network,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";
function NavItem({ icon, label, target }) {
  return (
    <a
      href={`#${target}`}
      className="flex flex-col items-center gap-1 text-gray-500 transition hover:text-black"
    >
      {icon}
      <span className="text-xs font-medium">{label}</span>
    </a>
  );
}
function ProjectCard({ number, title, description, tag, status, technologies, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group cursor-pointer rounded-3xl border border-gray-200 bg-white p-8 transition hover:-translate-y-2 hover:shadow-xl"
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-gray-400">{number}</span>
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
          {status}
        </span>
      </div>

      <h3 className="mt-8 text-2xl font-black text-gray-950">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-gray-500">{description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {technologies?.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
          >
            {tech}
          </span>
        ))}
      </div>

      <p className="mt-6 text-sm font-semibold text-gray-500">
        {tag} →
      </p>
    </motion.div>
  );
}
function App() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [isSending, setIsSending] = useState(false);
const [contactStatus, setContactStatus] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const certificates = [
  {
    id: 1,
    image: certificate1,
    title: "Certificate 1",
  },
  {
    id: 2,
    image: certificate2,
    title: "Certificate 2",
  },
  {
    id: 3,
    image: certificate3,
    title: "Certificate 3",
  },
  {
    id: 4,
    image: certificate4,
    title: "Certificate 4",
  },
  {
    id: 5,
    image: certificate5,
    title: "Certificate 5",
  },
  {
    id: 6,
    image: certificate6,
    title: "Certificate 6",
  },
  {
    id: 7,
    image: certificate7,
    title: "Certificate 7",
  },
  {
    id: 8,
    image: certificate8,
    title: "Certificate 8",
  },
  {
  id: 9,
  image: certificate9,
  title: "AI Internship - MAKECLOUDS",
},
];

    const projectDetails = {
    ProxiLink: {
      title: "ProxiLink",
      subtitle: "Offline Communication Network",
      problem:
        "Traditional communication depends on internet connectivity or cellular networks, which may not be available in certain situations.",
      solution:
        "ProxiLink explores nearby-device communication that allows users to exchange information without depending completely on traditional internet connectivity.",
      features: [
        "Nearby device discovery",
        "Offline messaging",
        "Peer-to-peer communication",
        "Multi-hop communication",
        "Failure recovery",
      ],
      technologies: ["React", "P2P", "WebRTC", "Networking"],
    },

    "LostFound+": {
      title: "LostFound+",
      subtitle: "Smart Lost and Found Platform",
      problem:
        "Managing lost and found items manually can be difficult, especially when users have no centralized system to report and search for items.",
      solution:
        "LostFound+ provides a centralized digital platform where users can report, discover, and manage lost and found items.",
      features: [
        "Lost item reporting",
        "Found item registration",
        "Search and filtering",
        "Image upload",
        "Item management",
      ],
      technologies: ["React", "Node.js", "Express", "MongoDB"],
    },

    "AI Projects": {
      title: "AI Projects",
      subtitle: "Artificial Intelligence & Machine Learning",
      problem:
        "Many real-world problems require intelligent systems that can analyze data and assist users with better decisions.",
      solution:
        "These projects explore practical applications of artificial intelligence and machine learning for solving real-world problems.",
      features: [
        "Data analysis",
        "Machine learning",
        "Prediction systems",
        "Intelligent automation",
        "AI experimentation",
      ],
      technologies: ["Python", "AI", "Machine Learning", "Data Science"],
    },

    "IEEE Research": {
      title: "IEEE Research",
      subtitle: "Research & Emerging Technologies",
      problem:
        "Emerging technologies require research, experimentation, and evaluation before they can be effectively applied to real-world problems.",
      solution:
        "Research work focuses on exploring innovative solutions in networking, artificial intelligence, software engineering, and emerging technologies.",
      features: [
        "Literature analysis",
        "System design",
        "Prototype development",
        "Performance evaluation",
        "Research documentation",
      ],
      technologies: ["Research", "AI", "Networking", "IEEE"],
    },
  };
    const askAssistant = () => {
    const q = question.toLowerCase().trim();

    if (!q) {
      setAnswer("Ask me something about Ashik, his skills, projects, or experience.");
      return;
    }

    if (
      q.includes("who are you") ||
      q.includes("about ashik") ||
      q.includes("about you") ||
      q.includes("who is ashik")
    ) {
      setAnswer(
        "I'm Ashik, a Computer Science Engineer interested in software engineering, AI, networking, and emerging technologies."
      );
    } 
    
    else if (
      q.includes("project") ||
      q.includes("projects")
    ) {
      setAnswer(
        "Ashik has worked on projects including ProxiLink, LostFound+, AI/ML projects, and IEEE research-oriented projects."
      );
    } 
    
    else if (
      q.includes("proxilink") ||
      q.includes("mesh")
    ) {
      setAnswer(
        "ProxiLink is an offline proximity-based communication concept designed to allow nearby devices to communicate without depending on traditional internet connectivity."
      );
    } 
    
    else if (
      q.includes("lostfound") ||
      q.includes("lost found")
    ) {
      setAnswer(
        "LostFound+ is a full-stack lost-and-found platform designed to help users report, discover, and manage lost items efficiently."
      );
    } 
    
    else if (
      q.includes("skill") ||
      q.includes("technology") ||
      q.includes("technologies")
    ) {
      setAnswer(
        "Ashik works with technologies including Python, JavaScript, React, Node.js, MongoDB, Java, C, AI/ML, networking, Git, and modern web technologies."
      );
    } 
    
    else if (
      q.includes("contact") ||
      q.includes("email") ||
      q.includes("hire")
    ) {
      setAnswer(
        "You can contact Ashik through the Contact section of this portfolio."
      );
    } 
    
    else if (
      q.includes("experience") ||
      q.includes("education")
    ) {
      setAnswer(
        "Ashik is developing his experience through Computer Science Engineering, academic projects, research, hackathons, and practical software development."
      );
    } 
    
    else if (
      q.includes("hello") ||
      q.includes("hi") ||
      q.includes("hey")
    ) {
      setAnswer(
        "Hey! 👋 Ask me about Ashik, his projects, skills, experience, or ProxiLink."
      );
    } 
    
    else {
      setAnswer(
        "I don't know that yet. Try asking about Ashik, projects, skills, ProxiLink, LostFound+, experience, or contact information."
      );
    }
  };

  return (
    <main className="min-h-screen bg-[#e9e9e7] p-4 md:p-8 flex items-center justify-center">
      
      {/* Main Portfolio Card */}
      <div className="relative w-full max-w-[1400px] min-h-[90vh] overflow-hidden rounded-[35px] bg-white shadow-2xl">

        {/* CV Button */}
        <a
  href="/cv/Ashik-CV.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="absolute right-6 top-6 z-10 flex items-center gap-2 rounded-2xl border border-gray-200 bg-white/80 px-4 py-3 text-sm font-medium shadow-sm backdrop-blur transition hover:scale-105"
>
  <FileText size={17} />
  CV
</a>

        {/* Hero Section */}
        <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-5 pb-28 pt-20">
        {/* Animated background */}
<div className="pointer-events-none absolute inset-0 overflow-hidden">

  <motion.div
    animate={{
      x: [0, 35, 0],
      y: [0, -25, 0],
      scale: [1, 1.15, 1],
    }}
    transition={{
      duration: 10,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-gray-200/70 blur-3xl"
  />

  <motion.div
    animate={{
      x: [0, -30, 0],
      y: [0, 30, 0],
    }}
    transition={{
      duration: 12,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-gray-100 blur-3xl"
  />

  <div
    className="absolute inset-0 opacity-[0.035]"
    style={{
      backgroundImage:
        "radial-gradient(#000 1px, transparent 1px)",
      backgroundSize: "24px 24px",
    }}
  />

</div>

         <motion.p
  initial={{ opacity: 0, y: 25 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="relative z-10 mb-4 text-lg font-semibold tracking-wide text-gray-600 md:text-xl"
>
  Hey, I'm Ashik 👋
</motion.p>

          <motion.h1
  initial={{ opacity: 0, y: 45 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1, delay: 0.2 }}
  className="relative z-10 text-center text-5xl font-black leading-tight tracking-tight text-gray-950 md:text-7xl lg:text-8xl"
>
  Computer Science
  <br />
  <motion.span
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1, delay: 0.7 }}
    className="bg-gradient-to-r from-gray-400 via-gray-600 to-gray-400 bg-clip-text text-transparent"
  >
    Engineer.
  </motion.span>
</motion.h1>

       <motion.p
  initial={{ opacity: 0, y: 25 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.5 }}
  className="relative z-10 mt-6 max-w-xl text-center text-sm leading-7 text-gray-500 md:text-base"
>
  Building meaningful digital experiences through software
  engineering, artificial intelligence, networking, and
  emerging technologies.
</motion.p>

       {/* Animated Developer Avatar */}
<div className="relative mt-10 flex h-64 w-64 items-center justify-center">

  {/* Glow */}
  <motion.div
    animate={{
      scale: [1, 1.08, 1],
      opacity: [0.35, 0.55, 0.35],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="absolute h-52 w-52 rounded-full bg-gray-300 blur-3xl"
  />

  {/* Rotating Ring */}
  <motion.div
    animate={{ rotate: 360 }}
    transition={{
      duration: 18,
      repeat: Infinity,
      ease: "linear",
    }}
    className="absolute h-60 w-60 rounded-full border border-dashed border-gray-300"
  />

  {/* Profile Photo */}
<motion.div
  animate={{ y: [0, -8, 0] }}
  transition={{
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="relative h-48 w-48 overflow-hidden rounded-full border-8 border-white shadow-2xl md:h-56 md:w-56"
>
  <img
    src={ashikProfile}
    alt="Ashik"
    className="h-full w-full object-cover object-center"
  />
</motion.div>

  {/* Floating Icons */}
  <motion.div
    animate={{ y: [0, -10, 0] }}
    transition={{
      duration: 2.5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="absolute right-2 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white shadow-lg"
  >
    <Cpu size={19} />
  </motion.div>

  <motion.div
    animate={{ y: [0, 10, 0] }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="absolute bottom-3 left-2 flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white shadow-lg"
  >
    <Network size={19} />
  </motion.div>

</div>

          {/* Ask Me */}
          <div className="relative mt-10 w-full max-w-xl">

  {/* Ask Input */}
  <div className="flex items-center rounded-full border border-gray-200 bg-white p-2 shadow-lg transition focus-within:ring-2 focus-within:ring-gray-300">

    <input
      type="text"
      value={question}
      onChange={(e) => setQuestion(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          askAssistant();
        }
      }}
      placeholder="Ask me anything..."
      className="flex-1 bg-transparent px-5 py-3 text-sm outline-none placeholder:text-gray-400"
    />

    <button
      onClick={askAssistant}
      className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white transition hover:scale-105"
    >
      <ArrowRight size={20} />
    </button>

  </div>

  {/* AI Response */}
  {answer && (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-3 rounded-3xl border border-gray-200 bg-white p-5 text-left shadow-xl"
    >

      <div className="flex items-start gap-3">

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-white">
          <Sparkles size={17} />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Ashik AI
          </p>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            {answer}
          </p>
        </div>

      </div>

    </motion.div>
  )}

</div>

          {/* Bottom Navigation */}
          <nav className="absolute bottom-6 left-1/2 flex w-[calc(100%-30px)] max-w-2xl -translate-x-1/2 items-center justify-center gap-1 rounded-3xl border border-gray-200 bg-white/90 p-2 shadow-xl backdrop-blur md:gap-2">

  <NavItem
    icon={<UserRound size={18} />}
    label="Me"
    target="about"
  />

  <NavItem
    icon={<FolderOpen size={18} />}
    label="Projects"
    target="projects"
  />

  <NavItem
    icon={<Sparkles size={18} />}
    label="Skills"
    target="skills"
  />

  <NavItem
    icon={<BriefcaseBusiness size={18} />}
    label="Experience"
    target="experience"
  />

  <NavItem
    icon={<Mail size={18} />}
    label="Contact"
    target="contact"
  />

</nav>

              </section>

        {/* About Section */}
        <section
          id="about"
          className="min-h-screen scroll-mt-10 px-6 py-24 md:px-16"
        >
      <motion.div
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-400">
            About Me
          </p>

          <h2 className="mt-3 text-4xl font-black text-gray-950 md:text-6xl">
            More than just
            <br />
            <span className="text-gray-400">a developer.</span>
          </h2>

          <p className="mt-8 max-w-3xl text-base leading-8 text-gray-500 md:text-lg">
  I'm Ashik, a Computer Science Engineer passionate about building
  practical, reliable, and user-focused digital solutions. I enjoy
  transforming ideas into working products by combining software
  engineering, artificial intelligence, networking, and modern web
  technologies.
</p>

<p className="mt-6 max-w-3xl text-base leading-8 text-gray-500 md:text-lg">
  My interests span across full-stack development, AI and machine
  learning, intelligent systems, peer-to-peer communication, and
  emerging technologies. Through academic projects, research,
  hackathons, and hands-on experimentation, I continuously explore
  how technology can be used to solve real-world problems.
</p>

<p className="mt-6 max-w-3xl text-base leading-8 text-gray-500 md:text-lg">
  I believe good engineering is not just about writing code — it's
  about understanding a problem, designing an effective solution,
  and creating technology that is useful, scalable, and meaningful.
  I'm constantly learning, experimenting, and improving my skills
  while working toward becoming a well-rounded software engineer.
</p>
</motion.div>

        </section>

        
        {/* Projects Section */}
        <section
          id="projects"
          className="relative min-h-screen scroll-mt-10 overflow-hidden bg-[#f5f5f3] px-6 py-24 md:px-16"
        >
          {/* Background decoration */}
          <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-gray-200/60 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            {/* Section heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400">
                My Work
              </p>

              <div className="mt-3 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <h2 className="text-4xl font-black leading-tight text-gray-950 md:text-6xl">
                  Selected
                  <br />
                  <span className="text-gray-400">Projects.</span>
                </h2>

                <p className="max-w-md text-sm leading-7 text-gray-500 md:text-base">
                  A collection of ideas, experiments, and solutions built
                  through software engineering, artificial intelligence,
                  networking, and research.
                </p>
              </div>
            </motion.div>

            {/* Project cards */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.15,
                  },
                },
              }}
              className="mt-14 grid gap-7 md:grid-cols-2"
            >
              {[
                {
                  number: "01",
                  title: "ProxiLink",
                  description:
                    "An offline proximity-based communication system designed to allow nearby devices to communicate without depending on traditional internet connectivity.",
                  tag: "Networking",
                  status: "Research",
                  technologies: ["React", "P2P", "Networking", "WebRTC"],
                  details: projectDetails.ProxiLink,
                },
                {
                  number: "02",
                  title: "LostFound+",
                  description:
                    "A full-stack platform that helps users report, discover, and manage lost and found items through a centralized digital system.",
                  tag: "Full Stack",
                  status: "Completed",
                  technologies: ["React", "Node.js", "MongoDB", "Express"],
                  details: projectDetails["LostFound+"],
                },
                {
                  number: "03",
                  title: "AI Projects",
                  description:
                    "Artificial intelligence and machine learning projects focused on applying intelligent systems to practical real-world problems.",
                  tag: "AI / ML",
                  status: "In Progress",
                  technologies: ["Python", "AI", "ML", "Data Science"],
                  details: projectDetails["AI Projects"],
                },
                {
                  number: "04",
                  title: "IEEE Research",
                  description:
                    "Research-oriented work exploring emerging technologies, networking, software engineering, and intelligent systems.",
                  tag: "Research",
                  status: "Research",
                  technologies: ["Research", "AI", "Networking", "IEEE"],
                  details: projectDetails["IEEE Research"],
                },
              ].map((project) => (
                <motion.div
                  key={project.number}
                  variants={{
                    hidden: { opacity: 0, y: 35 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <ProjectCard
                    number={project.number}
                    title={project.title}
                    description={project.description}
                    tag={project.tag}
                    status={project.status}
                    technologies={project.technologies}
                    github="https://github.com/"
                    demo="#"
                    onClick={() => setSelectedProject(project.details)}
                  />
                </motion.div>
              ))}
            </motion.div>

            <p className="mt-10 text-center text-xs font-medium tracking-wide text-gray-400">
              FOUR PROJECTS · CONTINUOUSLY LEARNING AND BUILDING
            </p>
          </div>
        </section>


     
        {/* Skills Section */}
        <section
          id="skills"
          className="relative min-h-screen scroll-mt-10 overflow-hidden px-6 py-24 md:px-16"
        >
          <div className="pointer-events-none absolute -left-20 top-40 h-72 w-72 rounded-full bg-gray-100 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400">
                My Expertise
              </p>

              <div className="mt-3 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <h2 className="text-4xl font-black leading-tight text-gray-950 md:text-6xl">
                  Skills &
                  <br />
                  <span className="text-gray-400">Technologies.</span>
                </h2>

                <p className="max-w-md text-sm leading-7 text-gray-500 md:text-base">
                  Technologies and tools I explore and use to build
                  applications, solve problems, and develop intelligent
                  digital solutions.
                </p>
              </div>
            </motion.div>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {[
                {
                  title: "Programming Languages",
                  subtitle: "CORE DEVELOPMENT",
                  icon: <Code2 size={23} />,
                  skills: ["Python", "JavaScript", "Java", "C"],
                },
                {
                  title: "Frontend Development",
                  subtitle: "USER INTERFACES",
                  icon: <Sparkles size={23} />,
                  skills: ["HTML", "CSS", "React", "Tailwind CSS"],
                },
                {
                  title: "Backend & Database",
                  subtitle: "SERVER AND DATA",
                  icon: <Cpu size={23} />,
                  skills: ["Node.js", "Express", "MongoDB"],
                },
                {
                  title: "AI & Emerging Technologies",
                  subtitle: "INTELLIGENT SYSTEMS",
                  icon: <Network size={23} />,
                  skills: [
                    "Artificial Intelligence",
                    "Machine Learning",
                    "Networking",
                    "P2P Communication",
                  ],
                },
                {
                  title: "Tools & Platforms",
                  subtitle: "DEVELOPMENT WORKFLOW",
                  icon: <FolderOpen size={23} />,
                  skills: ["Git", "GitHub", "VS Code", "Vercel"],
                },
              ].map((category, index) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="group rounded-[28px] border border-gray-200 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl md:p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-100 text-gray-800 transition duration-300 group-hover:bg-black group-hover:text-white">
                      {category.icon}
                    </div>

                    <span className="text-xs font-bold text-gray-300">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="mt-7 text-[10px] font-bold tracking-[0.25em] text-gray-400">
                    {category.subtitle}
                  </p>

                  <h3 className="mt-2 text-xl font-black text-gray-950 md:text-2xl">
                    {category.title}
                  </h3>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs font-semibold text-gray-600 transition duration-300 hover:border-black hover:bg-black hover:text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="mt-10 text-center text-xs font-medium tracking-widest text-gray-400">
              LEARNING · BUILDING · IMPROVING
            </p>
          </div>
        </section>

        {/* Certificates Section */}
        <section
          id="certificates"
          className="min-h-screen scroll-mt-10 bg-[#f5f5f3] px-6 py-24 md:px-16"
        >
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400">
                Achievements
              </p>

              <h2 className="mt-3 text-4xl font-black text-gray-950 md:text-6xl">
                Certificates &
                <br />
                <span className="text-gray-400">Recognition.</span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-gray-500 md:text-base">
                A collection of certifications, workshops, hackathons,
                and achievements from my learning journey.
              </p>
            </motion.div>

            <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {certificates.map((certificate, index) => (
                <motion.div
                  key={certificate.id}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
                  whileHover={{ y: -7 }}
                  className="group overflow-hidden rounded-[25px] border border-gray-200 bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-xl"
                >
                  <div className="flex h-52 items-center justify-center overflow-hidden rounded-2xl bg-gray-100">
                   <img
  src={certificate.image}
  alt={certificate.title}
  onClick={() => setSelectedCertificate(certificate)}
  className="h-full w-full cursor-pointer rounded-xl object-contain transition-transform duration-300 hover:scale-[1.02]"
/>
                  </div>

                  <div className="flex items-center justify-between px-2 pb-2 pt-5">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                        Achievement {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 text-lg font-bold text-gray-900">
                        {certificate.title}
                      </h3>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition group-hover:bg-black group-hover:text-white">
                      <ArrowRight size={18} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        
        {/* Experience Section */}
        <section
          id="experience"
          className="min-h-screen scroll-mt-10 bg-white px-6 py-24 md:px-16"
        >
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400">
                My Journey
              </p>

              <h2 className="mt-3 text-4xl font-black text-gray-950 md:text-6xl">
                Experience &
                <br />
                <span className="text-gray-400">Growth.</span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-gray-500 md:text-base">
                My journey in technology through education, practical
                projects, research, and continuous learning.
              </p>
            </motion.div>

            <div className="relative mt-16 ml-3 max-w-4xl border-l-2 border-gray-200 pl-8 md:ml-6 md:pl-12">

           {[
  {
    number: "01",
    title: "Full-Stack Development Intern — PULAN AI",
    category: "Internship",
    date: "08 June 2026 – 24 June 2026",
    description: "Successfully completed a Full-Stack Development internship at PULAN AI.",
    icon: <Code2 size={21} />,
  },
  {
    number: "02",
    title: "Artificial Intelligence Intern — MAKECLOUDS",
    category: "Internship",
    date: "23 December 2025 – 10 January 2026",
    description: "Completed an internship involving Python programming for AI, data handling, scripting, and problem-solving.",
    icon: <Sparkles size={21} />,
  },
  {
    number: "03",
    title: "Digital Marketing Intern — SKYPARK ITECH",
    category: "Internship",
    date: "11 August 2025 – 26 August 2025",
    description: "Successfully completed a Digital Marketing internship at SKYPARK ITECH IT SOLUTIONS.",
    icon: <FolderOpen size={21} />,
  },
  {
    number: "04",
    title: "Computer Science Engineering",
    category: "Education",
    description: "Building a strong foundation in computer science, programming, software engineering, algorithms, and emerging technologies.",
    icon: <Code2 size={21} />,
  },
  {
    number: "05",
    title: "Full Stack Development",
    category: "Practical Projects",
    description: "Exploring frontend and backend development through projects such as LostFound+.",
    icon: <FolderOpen size={21} />,
  },
  {
    number: "06",
    title: "AI & Networking Research",
    category: "Research & Innovation",
    description: "Exploring artificial intelligence, machine learning, peer-to-peer communication, and offline networking.",
    icon: <Network size={21} />,
  },
  {
    number: "07",
    title: "Continuous Learning",
    category: "Professional Development",
    description: "Improving technical skills through practice, certifications, workshops, and hackathons.",
    icon: <Sparkles size={21} />,
  },

].map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, x: 35 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className="relative mb-12 last:mb-0"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[42px] top-1 flex h-7 w-7 items-center justify-center rounded-full border-4 border-white bg-black md:-left-[57px]">
                    <div className="h-2 w-2 rounded-full bg-white" />
                  </div>

                  <div className="group rounded-[25px] border border-gray-200 bg-[#fafafa] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl md:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-gray-800 shadow-sm transition group-hover:bg-black group-hover:text-white">
                        {item.icon}
                      </div>

                      <span className="text-sm font-bold text-gray-300">
                        {item.number}
                      </span>
                    </div>

               <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
  {item.category}
</p>

{item.date && (
  <p className="mt-2 text-xs font-semibold text-gray-400">
    {item.date}
  </p>
)}

                    <h3 className="mt-2 text-xl font-black text-gray-950 md:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-500 md:text-base">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      <section
        id="contact"
        className="relative min-h-screen scroll-mt-10 overflow-hidden bg-[#f5f5f3] px-6 py-24 md:px-16"
      >
        <div className="pointer-events-none absolute -right-20 top-20 h-80 w-80 rounded-full bg-gray-200 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400">
              Get In Touch
            </p>

            <h2 className="mt-3 text-4xl font-black leading-tight text-gray-950 md:text-6xl">
              Let's Work
              <br />
              <span className="text-gray-400">Together.</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-500 md:text-base">
              Have a project, idea, or opportunity? I'd love to hear
              from you. Let's connect and create something meaningful.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">

            {/* Contact information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex flex-col justify-between rounded-[30px] bg-black p-8 text-white md:p-10"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-500">
                  Let's Connect
                </p>

                <h3 className="mt-5 text-3xl font-black leading-tight md:text-4xl">
                  Have something
                  <br />
                  in mind?
                </h3>

                <p className="mt-5 text-sm leading-7 text-gray-400">
                  I'm always interested in discussing new projects,
                  creative ideas, and opportunities to collaborate.
                </p>
              </div>

              <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-black">
                  <Mail size={23} />
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-gray-500">
                  Send me a message
                </p>

                <p className="mt-2 text-lg font-bold">
                  I'd love to hear from you.
                </p>
              </div>

              <p className="mt-10 text-xs tracking-widest text-gray-600">
                LET'S BUILD SOMETHING GREAT.
              </p>
            </motion.div>

            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-[30px] border border-gray-200 bg-white p-6 shadow-sm md:p-10"
            >
              <h3 className="text-2xl font-black text-gray-950">
                Send a Message
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Fill in the details below and I'll get back to you.
              </p>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();

                  if (isSending) return;

                  const form = e.currentTarget;
                  const formData = new FormData(form);

                  setIsSending(true);
                  setContactStatus("");

                  try {
                    await emailjs.send(
                      "service_mr8t70v",
                      "template_hp97qdd",
                      {
                        name: formData.get("name"),
                        email: formData.get("email"),
                        subject: formData.get("subject"),
                        message: formData.get("message"),
                      },
                      "DkqBfG15QRDSpj5PC"
                    );

                    setContactStatus("success");
                    form.reset();
                 } catch (error) {
  console.error("EmailJS error:", error);

  alert(
    error?.text ||
    error?.message ||
    JSON.stringify(error)
  );

  setContactStatus("error");
}finally {
                    setIsSending(false);
                  }
                }}
                className="mt-8 space-y-5"
              >
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm text-gray-900 outline-none transition focus:border-black focus:bg-white focus:ring-2 focus:ring-black/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="yourname@email.com"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm text-gray-900 outline-none transition focus:border-black focus:bg-white focus:ring-2 focus:ring-black/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="What would you like to discuss?"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm text-gray-900 outline-none transition focus:border-black focus:bg-white focus:ring-2 focus:ring-black/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Write your message here..."
                    required
                    className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm text-gray-900 outline-none transition focus:border-black focus:bg-white focus:ring-2 focus:ring-black/10"
                  />
                </div>

                {contactStatus === "success" && (
                  <p className="rounded-xl bg-green-50 p-4 text-sm font-medium text-green-700">
                    Message sent successfully! Thank you for contacting me.
                  </p>
                )}

                {contactStatus === "error" && (
                  <p className="rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">
                    Failed to send your message. Please try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSending}
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-black px-6 py-4 text-sm font-bold text-white transition duration-300 hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSending ? "Sending Message..." : "Send Message"}
                  {!isSending && <ArrowRight size={18} />}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
           </section>

      {/* Certificate Fullscreen Popup */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4"
            onClick={() => setSelectedCertificate(null)}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedCertificate(null)}
              className="absolute right-6 top-6 z-50 rounded-full bg-white px-4 py-2 text-xl font-bold text-black hover:bg-gray-300"
            >
              ✕
            </button>

            {/* Full certificate */}
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedCertificate.image}
              alt={selectedCertificate.title}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-[95vw] rounded-lg object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      </div>
    </main>
  );
}
export default App;