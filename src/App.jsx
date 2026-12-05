import React, { useState } from 'react';
import { Moon, Sun, Mail, Phone, MapPin, Github, Linkedin, ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(true);
  const [expandedCGPA, setExpandedCGPA] = useState(false);

  // Sample data - Replace with your actual information
  const personalInfo = {
    name: "Krish Teckchandani",
    title: "B.Tech. Computer Science Student at IIT Jodhpur",
    email: "krish2005tech@gmail.com",
    phone: "+91 9667164576",
    location: "Delhi, India",
    linkedin: "https://linkedin.com/in/krish-teckchandani",
    github: "https://github.com/krish2005tech",
    about: "Software Developer with strong foundations in Computer Science and hands-on experience building secure, scalable systems. Experienced in full-stack development, AI-powered applications, Retrieval-Augmented Generation (RAG) pipelines, and cloud-native engineering. Passionate about solving complex problems, optimizing system performance, and leveraging modern technologies and software engineering best practices to build impactful solutions."
  };

//  const skills = [
//   "C/C++", "Python", "JavaScript", "Golang", "SQL",
//   "React", "Node.js", "Flask", "FastAPI", "Django",
//   "MongoDB", "Redis", "Docker", "Kubernetes", "Git/GitHub","Kafka",
//   "TensorFlow", "PyTorch", "Pandas", "NumPy",
//   "AWS", "Google Cloud Platform", "Linux", "Computer Vision","Postman"
// ];
const skills = [
  // Languages
  "C/C++", "Python", "JavaScript", "TypeScript", "Golang", "Java", "Kotlin", "Swift", "SQL",
  // Frameworks & Web
  "React", "Next.js", "React Native", "Jetpack Compose", "Node.js",
  "Flask", "FastAPI", "Django", "MongoDB", "Redis", "Kafka",
  // Systems & Tools
  "Linux", "Bazel", "Git/GitHub", "Docker", "Kubernetes", "Postman", "WebRTC", "REST APIs",
  // Cloud
  "AWS", "Google Cloud Platform",
  // ML / CV
  "TensorFlow", "PyTorch", "Pandas", "NumPy", "OpenCV", "Computer Vision","RAG Pipelines", "LLMs", "NLP", "Deep Learning", "Pattern Recognition","Agent-based Systems", "Reinforcement Learning"
];

const projects = [
  {
    name: "Video-to-PDF: Computer Vision-Based Document Reconstruction",
    image: "/images/video-pdf.png",
    description: [
      "Built a computer vision pipeline that reconstructs high-quality PDF documents from videos by extracting and selecting optimal frames",
      "Implemented ORB feature detection, optical flow, homography estimation, and RANSAC-based perspective correction to identify and align document frames",
      "Applied image deblurring, shadow removal, CLAHE, and multi-frame fusion to improve document clarity and generate standardized A4 PDF outputs"
    ],
    github: "https://github.com/Krish2005tech/CV_Project"
  },
    {
    name: "TenderWorks: AI-Powered Government Works Estimation Platform",
    image: "/images/tendorworks.png",
    description: [
      "Developed an end-to-end government works estimation platform that transforms project briefs into concept drawings, quantity calculations, and evidence-backed Bills of Quantities (BOQs)",
      "Engineered persistent multi-stage AI workflows using LangGraph, FastAPI, and deterministic geometry and calculation engines for reliable estimation and verification",
      "Integrated document ingestion and NVIDIA-powered RAG with hybrid retrieval and reranking to ground estimates in source documents, alongside PDF, XLSX, DOCX, and CAD exports"
    ],
    github: "https://github.com/Krish2005tech/TendorWorks"
  },
  {
    name: "VoidShare: Encrypted Decentralized P2P File Sharing System",
    image: "/images/voidshare.jpg",
    description: [
      "Designed a secure peer-to-peer file sharing system using WebRTC and modern cryptographic standards",
      "Implemented AES-256, ECC, and RSA for end-to-end confidentiality and integrity",
      "Built resilient chunk-based transfers with real-time progress, session cleanup, and fault tolerance"
    ],
    github: "https://github.com/Krish2005tech/VoidShare"
  },
  {
    name: "Skribix: Hand-drawn Sketch Recognition Pipeline",
    image: "/images/Skribix.jpg",
    description: [
      "Engineered an ML pipeline using classical CV (HOG, BoVW, edge detection) and CNN architectures",
      "Achieved 81% accuracy using PCA + SVM on processed edge features",
      "Built an end-to-end workflow reducing manual intervention by 80% and improving operational speed"
    ],
    github: "https://github.com/Krish2005tech/Skribix"
  },
  // {
  //   name: "Multi-Gas Sensor Array Visualization App",
  //   image: "https://images.unsplash.com/photo-1581093448798-5b9a4d3c1f5d?w=400&h=250&fit=crop",
  //   description: [
  //     "Developed a real-time environmental monitoring app for ESP32 and Raspberry Pi hardware platforms",
  //     "Integrated Golang automation scripts achieving 95% accurate peak detection in sensor CSV files",
  //     "Implemented Google Drive API sync for continuous cloud-based data updates"
  //   ],
  //   github: "https://github.com/krish2005tech"
  // },
    {
    name: "BAI RAG: AI-Powered Academic Information Assistant",
    image: "/images/rag-bai.jpg",
    description: [
      "Developed a Retrieval-Augmented Generation (RAG) application to make institutional academic information accessible through natural-language queries",
      "Implemented document-based knowledge retrieval and LLM-powered response generation to provide context-aware answers grounded in institutional information",
      "Built a web-based interface to simplify information discovery and improve access to academic resources for students"
    ],
    github: "https://github.com/Krish2005tech/Rag_for_BAI"
  },
  {
    name: "Ignus’25 Web Development",
    image: "/images/ignus.jpg",
    description: [
      "Contributed to the official Ignus’25 website, enhancing accessibility and performance for 10,000+ users",
      "Improved responsiveness and reduced load time by 34%",
      "Implemented optimizations using React.js, Next.js, Tailwind CSS, and Django"
    ],
    github: "https://ignus-25.vercel.app/"
  }
];

const certificates = [
  {name: "Google Cloud CyberSecurity Certificate", url: "https://www.credly.com/badges/08077681-ff00-4ecf-a0ad-0318f7c371ad/linked_in_profile" },
  {name: "NVIDIA: Building RAG Agents with LLMs", url: "https://learn.nvidia.com/certificates?id=ArNVPNI4SaiTHmCQQ60Y4A#" },
  {name:"IBM: Introduction to Containers w/ Docker, Kubernetes & OpenShift",url:"https://www.coursera.org/account/accomplishments/verify/H7ZO5QMABBS4"},
  {name:"Oracle Cloud Infrastructure 2025 Certified Foundations Associate",url:"https://catalog-education.oracle.com/ords/certview/sharebadge?id=FCE6C1341DBA5FC7EE0D493CEAFC0FED530C79867E2821965A9C2CAD577A4B37"},
  {name:"Google Cloud Computing Foundations Certificate",url:"https://www.credly.com/badges/fdf08908-e8a7-4c03-ad69-930dacb93eb8/linked_in_profile"},
  {name: "AWS Cloud Essentials", url: "https://www.credly.com/badges/a16e21c7-a79a-4369-8740-a9057c9fd43d/linked_in_profile" },
  {name:"Cisco: Introduction to Cybersecurity",url:"https://www.credly.com/badges/e877100d-cf9f-47b2-86d4-d31c4469d34d/linked_in_profile"},
  {name:"Introduction to FinOps",url:"https://verify.skilljar.com/c/zpspjuxaoqmc"},
];

const positions = [
  { title: "Contingent Leader - Inter IIT Tech Meet 15.0", period: "2026 - Present" },
  {title:"Festival Chief - Ignus 2027",period:"2026 - Present"},
  { title: "Vice President - Board of Academic Interaction, IITJ", period: "2025 - 2026" },
  {title:"Core Member - DevLub Labs, IIT Jodhpur", period: "2024 - 2026"},
  {title:"Festival Chief - Varchas 2025",period:"2025"},
  { title: "Support Team Member - Placement & Training Cell, IIT Jodhpur", period: "2024 - 2025" },
  { title: "Assistant Head - Web Development, IGNUS’25", period: "2024 - 2025" },
  { title: "Assistant Head - Events, Sandstone Summit 4.0", period: "2024" }
];

const experiences = [
  {
    company: "Google",
    role: "Software Engineering Intern",
    location: "Bangalore, India",
    period: "May 2026 - July 2026",
    logo: "https://www.gstatic.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png",
    description: "During my summer 2026 internship on the Google Home team, I worked on cross-platform reliability features for the Android and iOS apps using C++, Kotlin, Swift, Jetpack Compose, SwiftUI, and Protocol Buffers. I built features around 30-day rolling metrics and partner caching that improved the accuracy of service status shown to users across 5M+ active devices. I also designed client-side telemetry pipelines that track real-time latency and availability SLOs across 3+ core user flows, which helped in cutting down critical debugging time. The internship taught me how to ship reliable code at scale, work across mobile platforms, and use data to find and fix problems quickly.",
    tools: ["C++", "Kotlin", "Swift", "Jetpack Compose", "SwiftUI", "Protocol Buffers"]
  }
];

const courses = [
  "Data Structures and Algorithms",
  "Design and Analysis of Algorithms",
  "Software Engineering",
  "Computer Networks",
  "Operating Systems",
  "Database Management Systems",
  "Artificial Intelligence",
  "Deep Learning",
  "Computer Vision",
  "Pattern Recognition and Machine Learning",
  "Cyber Security",
  "Computer Architecture",
  "Principles of Programming Languages",
  "Probability, Statistics and Stochastic Processes",
  "Quantum Cryptography and Coding",
  "Introduction to Computer Science",
  "Linear Algebra",
  "Multivariable Calculus"
];
  const education = {
    class10: { board: "CBSE", percentage: "99.3%", year: "2021" },
    class12: { board: "CBSE", percentage: "96.6%", year: "2023" },
    college: {
      name: "IIT Jodhpur",
      degree: "B.Tech Computer Science",
      cgpa: "9.68",
      year: "2023-Present(Sem 7)",
     subjects : [
  { name: "Data Structures and Algorithms", grade: "A" },
  { name: "Software Engineering", grade: "A-" },
  { name: "Computer Networks", grade: "A" },
  { name: "Operating Systems", grade: "A" },
  { name: "Database Management Systems", grade: "A" },
  { name: "Deep Learning", grade: "A-" },
  { name: "Artificial Intelligence", grade: "A" },
  { name: "Cyber Security", grade: "A" },
  { name: "Computer Vision", grade: "A" },
  { name: "Computer Architecture", grade: "A" },
  { name: "Design and Analysis of Algorithms", grade: "A" },
  // { name: "Principles of Programming Languages", grade: "B" },
  { name: "Pattern Recognition and Machine Learning", grade: "A*" },
  { name: "Probability, Statistics and Stochastic Processes", grade: "A" },
  { name: "Introduction to Computer Science", grade: "A" },
  { name: "Quantum Cryptography and Coding", grade: "A" },
  { name: "Linear Algebra", grade: "A" },
  { name: "Graph Theory & applications", grade: "A-" },
  { name: "Multivariable Calculus", grade: "A" }
]
    }
  };

  const achievements = [
  { 
    title: "Department Ranking 1st in B.Tech CSE", 
    description: `Secured 1st rank among 100+ students in the Computer Science department at IIT Jodhpur, with a CGPA of ${education.college.cgpa}`,
  },
  { 
    title: "10 SGPA in Second Semester", 
    description: "Secured a perfect 10 SGPA in the second semester at IIT Jodhpur, demonstrating exceptional understanding and mastery of coursework."
  },
  { 
    title: "Grade A in all Core CSE Courses", 
    description: "Consistently earned Grade A in all core Computer Science courses including Data Structures and Algorithms, Operating Systems, and Database Management Systems."
  },
  { 
    title: "JEE Advanced 2023 - All India Rank 3113", 
    description: "Secured an All India Rank of 3113 in the highly competitive JEE Advanced 2023 examination, leading to admission at IIT Jodhpur."
  },
  { 
    title: "JEE Mains 2023 - All India Rank 3022", 
    description: "Secured an All India Rank of 3022 in the highly competitive JEE Mains 2023 examination."
  }
];


  // const bgClass = darkMode ? 'bg-gray-900' : 'bg-gray-100';
  // const textClass = darkMode ? 'text-gray-100' : 'text-gray-900';
  // const cardClass = darkMode ? 'bg-gray-800' : 'bg-white';
  // const hoverClass = darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100';
  // const mutedTextClass = darkMode ? 'text-gray-400' : 'text-gray-600';
  // const secondaryTextClass = darkMode ? 'text-gray-300' : 'text-gray-700';
  // const tableHeaderClass = darkMode ? 'bg-gray-700' : 'bg-gray-100';
  // const borderClass = darkMode ? 'border-gray-700' : 'border-gray-200';
  // const expandedPanelClass = darkMode ? 'border-gray-700 bg-gray-750' : 'border-gray-200 bg-gray-50';

const bgClass = darkMode ? 'bg-gray-900' : 'bg-[#F5F3EF]';
const textClass = darkMode ? 'text-gray-100' : 'text-[#292824]';
const cardClass = darkMode ? 'bg-gray-800' : 'bg-[#FDFCFA]';
const hoverClass = darkMode ? 'hover:bg-gray-700' : 'hover:bg-[#EDEAE4]';
const mutedTextClass = darkMode ? 'text-gray-400' : 'text-[#89857D]';
const secondaryTextClass = darkMode ? 'text-gray-300' : 'text-[#625F58]';
const tableHeaderClass = darkMode ? 'bg-gray-700' : 'bg-[#EDEAE4]';
const borderClass = darkMode ? 'border-gray-700' : 'border-[#E5E1D9]';
const expandedPanelClass = darkMode
  ? 'border-gray-700 bg-gray-750'
  : 'border-[#E5E1D9] bg-[#F0EDE7]';
const revBgClass = darkMode ? 'border-[#F5F3EF]' : 'border-gray-900';


  return (
    <div className={`min-h-screen ${bgClass} ${textClass} transition-colors duration-300`}>
      {/* Header */}
      <header className={`${cardClass} shadow-lg sticky top-0 z-50`}>
        <div className="max-w-6xl mx-auto px-6 sm:px-6 py-4 sm:py-6">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
      <div className="flex-1 w-full sm:w-auto">
        <h1 className="text-2xl sm:text-4xl font-bold mb-1 sm:mb-2">{personalInfo.name}</h1>
        <p className={`text-base sm:text-xl mb-2 sm:mb-4 ${mutedTextClass}`}>
                {personalInfo.title}
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <Mail size={16} className="sm:w-4 sm:h-4"/>
                  <a href={`mailto:${personalInfo.email}`}><span>{personalInfo.email}</span></a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} className="sm:w-4 sm:h-4" />
                  <a href={`tel:${personalInfo.phone}`}><span>{personalInfo.phone}</span></a>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="sm:w-4 sm:h-4"/>
                  <span>{personalInfo.location}</span>
                </div>
              </div>
            </div>
                <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
              <a
                // href={personalInfo.linkedin}
                href="/resume_krish_teckchandani.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm sm:text-base text-center"
              >
                PDF ↓
              </a>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-3 rounded-lg ${hoverClass} transition-colors`}
              >
                {darkMode ? <Sun size={24} className="sm:w-6 sm:h-6"/> : <Moon size={24} className="sm:w-6 sm:h-6"/>}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">About Me</h2>
          <p className={`text-lg leading-relaxed ${secondaryTextClass}`}>
            {personalInfo.about}
          </p>
        </section>

        {/* Skills Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Skills</h2>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, idx) => (
              <div
                key={idx}
                className={`px-6 py-3 rounded-full ${cardClass} ${hoverClass} transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-lg`}
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Projects</h2>
          <div className="space-y-6">
            {projects.map((project, idx) => (
              <div
                key={idx}
                onClick={() => window.open(project.github, '_blank')}
                className={`${cardClass} rounded-lg shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-300`}
              >
                <div className="flex flex-col md:flex-row">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full md:w-80 h-64 object-cover"
                  />
                  <div className="p-6 flex-1">
                    <div className="flex items-center gap-2 mb-4">
                      <h3 className="text-2xl font-bold">{project.name}</h3>
                      {/* <Github size={20} /> */}
                       <ExternalLink size={20} />
                    </div>
                    <ul className={`space-y-2 ${secondaryTextClass}`}>
                      {project.description.map((point, i) => (
                        <li key={i} className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Experience</h2>
          <div className="space-y-6">
            {experiences.map((experience, idx) => (
              <div key={idx} className={`${cardClass} rounded-lg shadow-lg p-6`}>
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex items-start justify-center md:w-32">
                    <img
                      src={experience.logo}
                      alt={`${experience.company} logo`}
                      className="max-w-full h-auto object-contain"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                      <div>
                        <h3 className="text-2xl font-bold">{experience.role}</h3>
                        <p className="text-lg font-semibold">{experience.company}</p>
                      </div>
                      <span className={mutedTextClass}>{experience.period}</span>
                    </div>
                    <p className={`${mutedTextClass} mb-4`}>{experience.location}</p>
                    <p className={`${secondaryTextClass} leading-relaxed mb-4`}>
                      {experience.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {experience.tools.map((tool) => (
                          <span key={tool} className={`px-3 py-1 rounded-full border ${revBgClass} ${hoverClass} text-sm`}>
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Education</h2>
          <div className={`${cardClass} rounded-lg shadow-lg overflow-hidden`}>
            <table className="w-full">
              <thead className={tableHeaderClass}>
                <tr>
                  <th className="px-6 py-4 text-left">Level</th>
                  <th className="px-6 py-4 text-left">Institution/Board</th>
                  <th className="px-6 py-4 text-left">Score</th>
                  <th className="px-6 py-4 text-left">Year</th>
                </tr>
              </thead>
              <tbody>
                <tr className={`border-t ${borderClass}`}>
                  <td className="px-6 py-4 font-semibold">{education.college.degree}</td>
                  <td className="px-6 py-4">{education.college.name}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => setExpandedCGPA(!expandedCGPA)}
                      className={`px-4 py-2 rounded-lg ${hoverClass} transition-colors font-semibold`}
                    >
                      CGPA: {education.college.cgpa} {expandedCGPA ? '▲' : '▼'}
                    </button>
                  </td>
                  <td className="px-6 py-4">{education.college.year}</td>
                </tr>
                <tr className={`border-t ${borderClass}`}>
                  <td className="px-6 py-4 font-semibold">Class 12th</td>
                  <td className="px-6 py-4">{education.class12.board}</td>
                  <td className="px-6 py-4">{education.class12.percentage}</td>
                  <td className="px-6 py-4">{education.class12.year}</td>
                </tr>
                <tr className={`border-t ${borderClass}`}>
                  <td className="px-6 py-4 font-semibold">Class 10th</td>
                  <td className="px-6 py-4">{education.class10.board}</td>
                  <td className="px-6 py-4">{education.class10.percentage}</td>
                  <td className="px-6 py-4">{education.class10.year}</td>
                </tr>
              </tbody>
            </table>
            {expandedCGPA && (
              <div className={`p-6 border-t ${expandedPanelClass}`}>
                <h4 className="font-bold text-lg mb-4">Subject-wise Grades</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {education.college.subjects.map((subject, idx) => (
                    <div
                      key={idx}
                      className={`flex justify-between p-3 ${cardClass} rounded-lg`}
                    >
                      <span>{subject.name}</span>
                      <span className="font-bold">{subject.grade}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Important Courses */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Important Courses Taken</h2>
          <div className="flex flex-wrap gap-3">
            {courses.map((course, idx) => (
              <div
                key={idx}
                className={`px-6 py-3 rounded-full ${cardClass} ${hoverClass} transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-lg`}
              >
                {course}
              </div>
            ))}
          </div>
        </section>
        {/* Certificates Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Certifications</h2>
          <div className="space-y-3">
            {certificates.map((cert, idx) => (
              <a
                key={idx}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`block p-4 ${cardClass} rounded-lg ${hoverClass} transition-colors`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg">{cert.name}</span>
                  <ExternalLink size={18} />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Positions of Responsibility */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Positions of Responsibility</h2>
          <div className="space-y-3">
            {positions.map((pos, idx) => (
              <div key={idx} className={`p-4 ${cardClass} rounded-lg`}>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">{pos.title}</span>
                  <span className={mutedTextClass}>
                    {pos.period}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>



        {/* Achievements Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Achievements</h2>
          <div className="space-y-4">
            {achievements.map((achievement, idx) => (
              <div
                key={idx}
                className={`p-5 ${cardClass} rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300`}
              >
                <h3 className="text-xl font-semibold mb-2">{achievement.title}</h3>
                <p className={`${secondaryTextClass} leading-relaxed`}>
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
        </section>


      </main>

      {/* Footer */}
      <footer className={`${cardClass} shadow-lg mt-16`}>
        <div className="max-w-6xl mx-auto px-6 py-8 text-center">
          <div className="flex justify-center gap-6 mb-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-lg ${hoverClass} transition-colors`}
            >
              <Github size={24} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-lg ${hoverClass} transition-colors`}
            >
              <Linkedin size={24} />
            </a>
          </div>
          <p className={mutedTextClass}>
            © 2024 {personalInfo.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
