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

function App() {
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
          className="min-h-screen scroll-mt-10 bg-[#f5f5f3] px-6 py-24 md:px-16"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-400">
            Projects
          </p>

          <h2 className="mt-3 text-4xl font-black text-gray-950 md:text-6xl">
            Things I've
            <br />
            <span className="text-gray-400">built.</span>
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">

            <ProjectCard
  number="01"
  title="ProxiLink"
  description="An offline proximity-based communication system designed to allow nearby devices to communicate without depending on traditional internet connectivity."
  tag="Networking"
  status="Research"
  technologies={["React", "P2P", "Networking", "WebRTC"]}
    github="https://github.com/"
  demo="#"
  onClick={() => setSelectedProject(projectDetails.ProxiLink)}
/>

<ProjectCard
  number="02"
  title="LostFound+"
  description="A full-stack platform that helps users report, discover, and manage lost and found items through a centralized digital system."
  tag="Full Stack"
  status="Completed"
  technologies={["React", "Node.js", "MongoDB", "Express"]}
    github="https://github.com/"
  demo="#"
onClick={() => setSelectedProject(projectDetails["LostFound+"])}
/>

<ProjectCard
  number="03"
  title="AI Projects"
  description="Artificial intelligence and machine learning projects focused on applying intelligent systems to practical real-world problems."
  tag="AI / ML"
  status="In Progress"
  technologies={["Python", "AI", "ML", "Data Science"]}
    github="https://github.com/"
  demo="#"
 onClick={() => setSelectedProject(projectDetails["AI Projects"])}
/>

<ProjectCard
  number="04"
  title="IEEE Research"
  description="Research-oriented work exploring emerging technologies, networking, software engineering, and intelligent systems."
  tag="Research"
  status="Research"
  technologies={["Research", "AI", "Networking", "IEEE"]}
   github="https://github.com/"
  demo="#"
  onClick={() => setSelectedProject(projectDetails["IEEE Research"])}
/>

          </div>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          className="min-h-screen scroll-mt-10 px-6 py-24 md:px-16"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-400">
            Skills
          </p>

          <h2 className="mt-3 text-4xl font-black text-gray-950 md:text-6xl">
            My
            <br />
            <span className="text-gray-400">toolbox.</span>
          </h2>

          <div className="mt-12 flex flex-wrap gap-3">
            {[
              "Python",
              "JavaScript",
              "React",
              "Node.js",
              "MongoDB",
              "C",
              "Java",
              "Machine Learning",
              "Artificial Intelligence",
              "Networking",
              "Git",
              "VS Code",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-gray-200 bg-white px-5 py-3 text-sm font-medium shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
        {/* Certificates Section */}
<section
  id="certificates"
  className="min-h-screen scroll-mt-10 bg-[#f5f5f3] px-6 py-24 md:px-16"
>
  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-400">
    Certificates
  </p>

  <h2 className="mt-3 text-4xl font-black text-gray-950 md:text-6xl">
    Things I've
    <br />
    <span className="text-gray-400">achieved.</span>
  </h2>

  <p className="mt-6 max-w-xl leading-7 text-gray-500">
    A collection of certifications, hackathons, workshops, and achievements
    from my learning journey.
  </p>

  {/* Certificate Gallery */}
  <div className="mt-16 flex min-h-[500px] items-center justify-center">
    <div className="relative h-[450px] w-full max-w-6xl">
      
      {certificates.map((certificate, index) => (
        <CertificateCard
          key={certificate.id}
          certificate={certificate}
          index={index}
        />
      ))}

    </div>
  </div>
</section>

        {/* Experience Section */}
        <section
          id="experience"
          className="min-h-screen scroll-mt-10 bg-[#f5f5f3] px-6 py-24 md:px-16"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-400">
            Experience
          </p>

          <h2 className="mt-3 text-4xl font-black text-gray-950 md:text-6xl">
            My
            <br />
            <span className="text-gray-400">journey.</span>
          </h2>

          <div className="mt-12 max-w-3xl border-l-2 border-gray-200 pl-8">

            <h3 className="text-2xl font-bold">
              Computer Science Engineering
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Education & Development
            </p>

            <p className="mt-5 leading-8 text-gray-500">
              Developing skills across software engineering, artificial
              intelligence, networking, web development, and emerging
              technologies through academic projects and practical
              experimentation.
            </p>

          </div>
        </section>


         {/* CONTACT SECTION */}
<section
  id="contact"
  className="min-h-screen bg-white px-6 py-24"
>
  <div className="mx-auto max-w-6xl">

    {/* Heading */}
    <div className="mb-14 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">
        Get In Touch
      </p>

      <h2 className="text-4xl font-bold tracking-tight text-gray-900 md:text-6xl">
        Let's Work Together
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-500 md:text-lg">
        Have a project, idea, or opportunity?
        I'd love to hear from you. Send me a message and
        I'll get back to you as soon as possible.
      </p>
    </div>

    {/* Contact Box */}
    <div className="mx-auto max-w-3xl rounded-[2rem] border border-gray-200 bg-white p-6 shadow-xl md:p-10">

      <form
  onSubmit={(e) => {
    e.preventDefault();

    emailjs.send(
      "service_mr8t70v",
      "template_hp97qdd",
      {
        name: e.target.name.value,
        email: e.target.email.value,
        subject: e.target.subject.value,
        message: e.target.message.value,
      },
      "DkqBfG15QRDSpj5PC"
    )
    .then(() => {
      alert("Message sent successfully! Thank you for contacting me.");
      e.target.reset();
    })
    .catch((error) => {
      console.error(error);
      alert("Failed to send message. Please try again.");
    });
  }}
        className="space-y-6"
      >

        {/* Name */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Your Name
          </label>

          <input
            type="text"
            name="name"
            placeholder="Mohammed Ashik"
            required
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-gray-900 outline-none transition focus:border-black focus:bg-white focus:ring-2 focus:ring-black/10"
          />
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            placeholder="yourname@email.com"
            required
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-gray-900 outline-none transition focus:border-black focus:bg-white focus:ring-2 focus:ring-black/10"
          />
        </div>

        {/* Subject */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Subject
          </label>

          <input
            type="text"
            name="subject"
            placeholder="Project / Collaboration / Opportunity"
            required
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-gray-900 outline-none transition focus:border-black focus:bg-white focus:ring-2 focus:ring-black/10"
          />
        </div>

        {/* Message */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Message
          </label>

          <textarea
          name="message"
            rows="6"
            placeholder="Tell me about your project or idea..."
            required
            className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-gray-900 outline-none transition focus:border-black focus:bg-white focus:ring-2 focus:ring-black/10"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-black px-6 py-4 text-sm font-semibold text-white transition hover:scale-[1.01] hover:bg-gray-800"
        >
          Send Message
          <ArrowRight size={18} />
        </button>

      </form>

    </div>

    {/* Contact Links */}
    <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-500">

      <a
        href="mailto:yourmail@gmail.com"
        className="transition hover:text-black"
      >
        Email
      </a>

      <a
        href="https://www.linkedin.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="transition hover:text-black"
      >
        LinkedIn
      </a>

      <a
        href="https://github.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="transition hover:text-black"
      >
        GitHub
      </a>

    </div>

  </div>
</section>
      {/* Project Details Popup */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[30px] bg-white p-7 shadow-2xl md:p-10"
            >

              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-black hover:text-white"
              >
                ✕
              </button>

              {/* Project Heading */}
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">
                Project
              </p>

              <h2 className="mt-3 pr-12 text-4xl font-black text-gray-950 md:text-5xl">
                {selectedProject.title}
              </h2>

              <p className="mt-2 text-lg text-gray-400">
                {selectedProject.subtitle}
              </p>

              {/* Problem */}
              <div className="mt-10">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-400">
                  Problem
                </p>

                <p className="mt-3 leading-7 text-gray-600">
                  {selectedProject.problem}
                </p>
              </div>

              {/* Solution */}
              <div className="mt-8">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-400">
                  Solution
                </p>

                <p className="mt-3 leading-7 text-gray-600">
                  {selectedProject.solution}
                </p>
              </div>

              {/* Features */}
              <div className="mt-8">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-400">
                  Features
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {selectedProject.features.map((feature) => (
                    <div
                      key={feature}
                      className="rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600"
                    >
                      ✓ {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="mt-8">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-400">
                  Technologies
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-600"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">

                <a
                  href="#"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-black px-6 py-4 text-sm font-semibold text-white transition hover:scale-[1.02]"
                >
                  GitHub
                  <ArrowRight size={17} />
                </a>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="flex flex-1 items-center justify-center rounded-full border border-gray-200 px-6 py-4 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
                >
                  Close
                </button>

              </div>

            </motion.div>
          </motion.div>
        )}
            </AnimatePresence>

      </div>
    </main>
  );
}

function NavItem({ icon, label, target }) {
  const handleClick = () => {
    document.getElementById(target)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={handleClick}
      className="flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-3 py-3 text-gray-500 transition hover:bg-gray-100 hover:text-black"
    >
      {icon}

      <span className="text-[11px] font-medium md:text-xs">
        {label}
      </span>
    </button>
  );
}
function ProjectCard({
  number,
  title,
  description,
  tag,
  technologies,
  status,
  github,
  demo,
  onClick,
}) {
  return (
   <div
  onClick={onClick}
  className="group relative cursor-pointer overflow-hidden rounded-[28px] border border-gray-200 bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
>

      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-gray-300">
          {number}
        </span>

        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-500">
          {status}
        </span>
      </div>

      <div className="relative mt-6 flex h-48 items-center justify-center overflow-hidden rounded-2xl bg-[#f3f3f1]">

        <div className="absolute inset-0 opacity-30">
          <div className="absolute left-10 top-10 h-20 w-20 rounded-full bg-gray-300 blur-2xl" />
          <div className="absolute bottom-5 right-10 h-24 w-24 rounded-full bg-gray-400 blur-3xl" />
        </div>

        <div className="relative text-center transition duration-500 group-hover:scale-110">
          <Code2
            size={45}
            strokeWidth={1.5}
            className="mx-auto text-gray-700"
          />

          <p className="mt-3 text-xl font-black text-gray-800">
            {title}
          </p>

          <p className="mt-1 text-xs uppercase tracking-[0.25em] text-gray-400">
            {tag}
          </p>
        </div>

      </div>

      <h3 className="mt-7 text-2xl font-black text-gray-950">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-gray-500">
        {description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-500"
          >
            {technology}
          </span>
        ))}
      </div>

      <div className="mt-7 flex gap-3">

        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-black px-4 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
        >
          GitHub
          <ArrowRight size={16} />
        </a>

        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
        >
          Live Demo
          <ArrowRight size={16} />
        </a>

      </div>

    </div>
  );
}

function CertificateCard({ certificate, index }) {
  const [active, setActive] = useState(false);

  const positions = [
    { left: "2%", top: "100px", rotate: -8 },
    { left: "15%", top: "30px", rotate: 6 },
    { left: "29%", top: "85px", rotate: -4 },
    { left: "42%", top: "20px", rotate: 5 },
    { left: "55%", top: "90px", rotate: -6 },
    { left: "68%", top: "25px", rotate: 7 },
    { left: "78%", top: "105px", rotate: -5 },
    { left: "87%", top: "45px", rotate: 4 },
  ];

  const position = positions[index];

  return (
    <motion.div
      onClick={() => setActive(!active)}
      initial={{
        opacity: 0,
        y: 40,
        rotate: 0,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotate: active ? 0 : position.rotate,
      }}
      animate={{
        left: active ? "50%" : position.left,
        top: active ? "50%" : position.top,
        x: active ? "-50%" : "0%",
        y: active ? "-50%" : "0%",
        rotate: active ? 0 : position.rotate,
        scale: active ? 1.15 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 180,
        damping: 18,
      }}
      whileHover={{
        scale: active ? 1.15 : 1.05,
      }}
      className="absolute w-[230px] cursor-pointer overflow-hidden rounded-2xl border-8 border-white bg-white shadow-2xl md:w-[310px]"
      style={{
        zIndex: active ? 50 : index + 1,
      }}
    >
      <img
        src={certificate.image}
        alt={certificate.title}
        className="block h-auto w-full"
      />

      {/* Small label */}
      <div className="absolute bottom-0 left-0 right-0 bg-black/75 px-3 py-2 text-center text-xs font-semibold text-white">
        {certificate.title}
      </div>
    </motion.div>
  );
}
export default App;