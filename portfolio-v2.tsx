"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import siukimage from './public/Assests/siuk.png'
import pharmacyImage from './public/Assests/pharmacyproject.png'
import cuihrportal from './public/Assests/cuihrportal.png'
import taskhero from './public/Assests/taskhero.png'
import adzysGoods from './public/Assests/adzysgoods.png'
import {
  Code,
  User,
  Briefcase,
  GraduationCap,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  ArrowRight,
  Moon,
  Sun,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import Image from "next/image"

export default function PortfolioV2() {
  const [activeSection, setActiveSection] = useState("home")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(true)

  // Cambiar tema claro/oscuro
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  // Cambiar sección activa basado en scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section")
      const scrollPosition = window.scrollY + 100

      sections.forEach((section) => {
        const sectionTop = section.offsetTop
        const sectionHeight = section.offsetHeight

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(section.id)
        }
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { id: "home", label: "Home", icon: <Code size={18} /> },
    { id: "about", label: "About", icon: <User size={18} /> },
    { id: "projects", label: "Projects", icon: <Briefcase size={18} /> },
    { id: "experience", label: "Experience", icon: <Briefcase size={18} /> },
    { id: "education", label: "Education", icon: <GraduationCap size={18} /> },
    { id: "contact", label: "Contact", icon: <Mail size={18} /> },
  ]

  const skills = [
    { 
      category: "Mobile Development", 
      items: ["React Native", "iOS (Swift, Objective-C)", "Android (Java, Kotlin)", "Flutter (Dart)"] 
    },
    { 
      category: "Programming Languages", 
      items: ["JavaScript", "TypeScript", "Swift", "Java", "Kotlin", "Dart", "Objective-C", "C++", ".NET"] 
    },
    { 
      category: "Frameworks & Tools", 
      items: ["Redux", "Android SDK", "iOS SDK", "Xcode", "Android Studio", "SwiftUI", "UIKit", "Expo", "CLI Tools", "Node.js"] 
    },
    { 
      category: "API Integration & Protocols", 
      items: ["RESTful APIs", "GraphQL", "WebSocket"] 
    },
    { 
      category: "UI/UX Design", 
      items: ["Material Design (Android)", "Human Interface Guidelines (iOS)"] 
    },
    { 
      category: "Version Control & Testing", 
      items: ["Git (GitHub, GitLab)", "XCTest", "JUnit", "Jest", "Enzyme"] 
    },
    { 
      category: "Data Storage & Sync", 
      items: ["Firebase", "SQLite", "Core Data", "Room", "AsyncStorage", "Realm"] 
    },
    { 
      category: "Development Practices", 
      items: ["Agile Methodology", "Automated Testing", "Continuous Integration"] 
    },
    { 
      category: "Architecture & State Management", 
      items: ["Redux", "MVVM", "MVC", "Clean Architecture", "Reactive Programming (RxSwift, RxJava)", "Dependency Injection (Dagger, Koin, Hilt)"] 
    }
  ];
  

  const projects = [
    {
      title: "Tailor AR",
      description: "An innovative AR-powered mobile app that allows users to preview clothing and tailoring styles in real time. Features include virtual fitting, measurement tracking, and an interactive shopping experience.",
      technologies: ["React Native", "Nextjs","Next three js ","  ARcore & Arkit ","Three.js","AR.js","openCV"],
      image: siukimage,
      github: "",
      demo: "",
      unavailableMessage: null
    },
    {
      title: "Creative AI Gen",
    description: "An AI-powered mobile app that generates creative content including text, images, and design mockups. Users can input prompts to create social media posts, blog ideas, and even AI art directly from their phones. Integrated with cloud storage for saving and sharing generated content.",
    technologies: ["React Native", "TensorFlow.js", "OpenAI API", "Firebase", "Expo"],
      image: pharmacyImage,
      github: "https://github.com/Alexander-app",
      demo: "#",
      unavailableMessage: "This is a desktop application and cannot be demoed online. Please check the GitHub repository for more details."
    },
    {
      title: "CUI HR PORTAL",
      description: "CUIHR Portal is a faculty management system designed to maintain and organize faculty records within an CUI Attock campus.",
      technologies: ["React", "Node js","Next js","MySQL","Tailwind CSS"],
      image: cuihrportal,
      github: "https://github.com/Alexander-app",
      demo: "#",
      unavailableMessage: "This project is for internal use at CUI Attock campus and cannot be accessed publicly."
    },
    {
      title: "Task Hero ",
      description: "A mobile e-commerce application built with React Native, enabling users to browse, purchase, and manage products and services. Features include secure payments, direct messaging, and a clean mobile-first UI.",
      technologies: ["React Native", "Redux", "Node.js", "Express.js", "MongoDB", "Mongoose"],
      image: taskhero,
      github: "https://github.com/Alexander-app",
      demo: "https://www.figma.com/design/TN37irm6Ue1no0cIics7V8/TaskHero---UI-UX?node-id=1-19497&p=f&t=L4jUGFJt9o8uBgtX-0",
      unavailableMessage: "I cannot make the repository public as this project is being developed for a client, and the source code is not intended for public access."
    },
    {
      title: "8Berry",
    description: "A short-video sharing mobile app inspired by TikTok. Users can record, edit, and share videos with music, filters, and effects. Includes real-time comments, likes, and social sharing features.",
    technologies: ["React Native", "Firebase", "Node.js", "FFmpeg", "Cloudinary"],
      image: adzysGoods,
      github: "https://github.com/Alexander-app",
      demo: "https://www.figma.com/design/iBAVr5tCMkfyFnzpjuMxzN/Stef-old-design--?m=auto&fuid=1305391057384688689",
      unavailableMessage: "I cannot make the repository public as this project is being developed for a client, and the source code is not intended for public access."
    },
  ]

  const education = [
    {
      period: "—", // years not mentioned in CV (you can add if known, e.g., 2013–2017)
      title: "Bachelor of Science in Computer Science",
      institution: "University of California",
      marks: "Focused on software development and mobile application programming."
    }
  ];
  

  const experience = [
    {
      period: "Feb 2022 – Present",
      title: "Senior React Native Developer",
      company: "Trango Tech",
      description: "Oversaw the development and improvement of 25+ mobile applications, ensuring efficient infrastructure, enhanced performance, and improved user engagement.",
      technologies: ["React Native", "Redux", "Swift", "Kotlin", "Java", "Objective-C", "Node.js", "REST APIs"]
    },
    {
      period: "Jul 2018 – Jan 2022",
      title: "React Native Developer",
      company: "Westcombe Tech Ltd",
      description: "Collaborated with cross-functional teams to ship 20+ app features, optimize performance, transition web apps to React Native, and enhance mobile accessibility.",
      technologies: ["React Native", "Redux", "GraphQL", "REST APIs", "iOS SDK", "Android SDK"]
    },
    {
      period: "Apr 2017 – Jun 2018",
      title: "Junior Mobile App Developer",
      company: "Shinetech Software",
      description: "Maintained and enhanced 10+ mobile applications, implemented automated testing and CI/CD pipelines, and supported debugging sessions to improve app stability and user satisfaction.",
      technologies: ["React Native", "JavaScript", "TypeScript", "CI/CD", "UI/UX Testing"]
    }
  ];
  

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/RESUME (2).pdf';
    link.download = 'Alxendar_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  const handleSubmitContact = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message')
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert('Message sent successfully!');
        (e.target as HTMLFormElement).reset();
      } else {
        alert('Failed to send message. Please try again.');
      }
    } catch (error) {
      alert('An error occurred. Please try again later.');
    }
  }

  const handleProjectLink = (link: string, message: string | null) => {
    if (link === "#") {
      alert(message || "This link is currently unavailable.");
      return;
    }
    window.open(link, "_blank");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f172a] text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-[#0f172a]/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-indigo-500 flex items-center justify-center text-white font-bold">
              TA
            </div>
            <span className="font-bold"> Alexander Zmyewski  </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#home"
              className="text-gray-600 dark:text-gray-300 hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-gray-600 dark:text-gray-300 hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
            >
              About
            </a>
            <a
              href="#projects"
              className="text-gray-600 dark:text-gray-300 hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="text-gray-600 dark:text-gray-300 hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-4">
           
            <Button variant="ghost" size="icon" onClick={() => setDarkMode(!darkMode)} className="rounded-full">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden rounded-full"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>

            
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white dark:bg-[#0f172a] pt-16"
          >
            <nav className="container mx-auto px-4 py-8 flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-800"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-md bg-gray-100 dark:bg-gray-800">{item.icon}</div>
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <ChevronRight size={20} className="text-gray-400" />
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="pt-5">
        {/* Hero Section */}
        <main className=" bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 opacity-20"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center lg:text-left"
              >
                <Badge className="mb-4 bg-blue-500/10 text-blue-500 dark:bg-blue-400/10 dark:text-blue-400">
                  Mobile App Developer
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
                  Crafting Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">Experiences</span>
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0">
                Mobile App Developer specializing in React Native, building high-performing, scalable applications for iOS and Android that enhance user engagement and business growth.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                  <Button 
                    onClick={handleDownloadResume} 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105"
                  >
                    Download Resume
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-semibold py-3 px-8 rounded-full transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    onClick={() => {
                      const projectsSection = document.getElementById('projects');
                      if (projectsSection) {
                        projectsSection.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    Explore Projects
                  </Button>
                </div>
                <div className="flex justify-center lg:justify-start gap-6">
                  <a
                    href="https://github.com/Alexander-app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors z-20"
                    aria-label="GitHub Profile"
                  >
                    <Github size={24} />
                  </a>
                  <a
                    href=""
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors z-20"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin size={24} />
                  </a>
                  <a
                    href="mailto:alexander.app98@gmail.com"
                    className="text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors z-20"
                    aria-label="Send Email"
                  >
                    <Mail size={24} />
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="hidden lg:flex justify-center items-center"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
                  <img
                    src="/profile.jpg"
                    alt="ALEXANDER ZMYEWSKI"
                    className="relative z-10 w-80 h-80 rounded-full border-4 border-white dark:border-gray-800 shadow-xl object-cover"
                  />
                  <div className="absolute -bottom-4 -right-4 bg-white dark:bg-gray-800 rounded-full p-4 shadow-lg">
                    <Code size={32} className="text-blue-500" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <Badge className="mb-4 bg-green-500/10 text-green-500 dark:bg-green-400/10 dark:text-green-400">
                About Me
              </Badge>
              <h2 className="text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500">
              Senior React Native  Mobile Developer
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                Transforming ideas into pTransforming ideas into powerful mobile and web applications with a focus on performance, scalability, and user experience across platformsowerful web applications with a focus on performance, scalability, and user experience.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 transform hover:scale-105 transition-all duration-300"
                >
                  <h3 className="text-2xl font-bold mb-4 text-blue-500 dark:text-blue-400">My Expertise</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  As a Senior React Native Developer, I specialize in building high-performing, cross-platform mobile applications for iOS and Android. With 8+ years of hands-on experience, I have delivered scalable solutions that improve app performance, reduce development time, and enhance user engagement. My expertise spans React Native, Redux, Swift, Kotlin, and JavaScript ecosystems, where I merge cutting-edge mobile technologies with intuitive UI/UX design to create seamless, user-centric experiences. I am passionate about optimizing performance, architecting clean and scalable codebases, and collaborating with cross-functional teams to deliver impactful digital products.

                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 transform hover:scale-105 transition-all duration-300"
                >
                  <h3 className="text-2xl font-bold mb-4 text-purple-500 dark:text-purple-400">My Approach</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  I thrive on solving complex challenges and collaborating within diverse teams. My focus is on developing scalable mobile and web solutions that exceed expectations, emphasizing clean code, high performance, and intuitive user interactions to drive lasting impact.

                  </p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
                  <h3 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Tech Stack</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                    {[
  // Mobile Frameworks
  "React Native",
  "iOS (Swift, Objective-C)",
  "Android (Java, Kotlin)",
  "Flutter (Dart)",
  "SwiftUI",
  "UIKit",
  "Expo",

  // State Management & Architecture
  "Redux",
  "Google Maps API",
  "Mapbox",

"CI/CD",

  // Mobile Databases & Storage
  "Firebase",
  "SQLite",


  // API & Integration
  "RESTful APIs",
  "GraphQL",
  "WebSocket",
"Github" ,"Git",


  // Tools & IDEs
  "Xcode",

].map((tech, index) => (
                      <div
                        key={tech}
                        className="p-4 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 flex items-center gap-3 hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out"
                      >
                        <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-500"></div>
                        <span className="text-gray-700 dark:text-gray-300 font-medium text-sm">{tech}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-6 rounded-xl bg-gradient-to-br from-blue-400 to-purple-500 text-white shadow-lg transform hover:scale-105 transition-all duration-300">
                    <div className="text-4xl font-bold mb-2">9+</div>
                    <div className="text-sm uppercase tracking-wide">Years of Experience</div>
                  </div>
                  <div className="p-6 rounded-xl bg-gradient-to-br from-green-400 to-blue-500 text-white shadow-lg transform hover:scale-105 transition-all duration-300">
                    <div className="text-4xl font-bold mb-2">40+</div>
                    <div className="text-sm uppercase tracking-wide">Projects Completed</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Projects, Experience, Education, and Contact sections would follow here, 
            styled similarly with gradients, animations, and improved layouts */}
      </main>

        {/* About Section */}
    

        {/* Experience Section */}
        <section id="experience" className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <Badge className="mb-4 bg-teal-500/10 text-teal-500 dark:bg-teal-400/10 dark:text-teal-400">
                Experience
              </Badge>
              <h2 className="text-3xl font-bold mb-4">My Experience</h2>
              <p className="text-gray-600 dark:text-gray-300">
                My professional experience and achievements.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {experience.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-6 mb-12 last:mb-0"
                >
                  <div className="hidden sm:block pt-1">
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center shadow-sm">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-teal-500 to-indigo-500"></div>
                    </div>
                    {index !== experience.length - 1 && (
                      <div className="w-0.5 h-full bg-gray-200 dark:bg-gray-700 ml-6 mt-2"></div>
                    )}
                  </div>

                  <Card className="flex-1 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold">{item.title}</h3>
                          <p className="text-gray-600 dark:text-gray-400">{item.company}</p>
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{item.period}</span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">{item.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {item.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary">{tech}</Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <Badge className="mb-4 bg-teal-500/10 text-teal-500 dark:bg-teal-400/10 dark:text-teal-400">
                Projects
              </Badge>
              <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
              <p className="text-gray-600 dark:text-gray-300">
                Here are some of my recent projects that showcase my skills and experience.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <CardContent className="p-6">
                      <div className="aspect-video rounded-lg bg-gray-100 dark:bg-gray-700 mb-6">
                         <Image src={project.image} alt={project.title} width={800} height={500} className=" w-full h-full object-fill" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="secondary">{tech}</Badge>
                        ))}
                      </div>
                      <div className="flex gap-4">
                        <Button 
                          variant="outline" 
                          className="flex-1"
                          onClick={() => handleProjectLink(project.github, project.unavailableMessage)}
                        >
                          <div className="flex items-center">
                            <Github className="w-4 h-4 mr-2" />
                            Code
                          </div>
                        </Button>
                        <Button 
                          className="flex-1 bg-gradient-to-r from-teal-500 to-indigo-500 hover:from-teal-600 hover:to-indigo-600 text-white"
                          onClick={() => handleProjectLink(project.demo, project.unavailableMessage)}
                        >
                          <div className="flex items-center">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Demo
                          </div>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-20 bg-gray-100 dark:bg-gray-900/50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <Badge className="mb-4 bg-teal-500/10 text-teal-500 dark:bg-teal-400/10 dark:text-teal-400">
                Education
              </Badge>
              <h2 className="text-3xl font-bold mb-4">My Academic Background</h2>
              <p className="text-gray-600 dark:text-gray-300">
                My educational journey and professional training.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-6 mb-12 last:mb-0"
                >
                  <div className="hidden sm:block pt-1">
                    <div className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center shadow-sm">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-teal-500 to-indigo-500"></div>
                    </div>
                    {index !== education.length - 1 && (
                      <div className="w-0.5 h-full bg-gray-200 dark:bg-gray-700 ml-6 mt-2"></div>
                    )}
                  </div>

                  <Card className="flex-1 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold">{item.title}</h3>
                          <p className="text-gray-600 dark:text-gray-400">{item.institution}</p>
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{item.period}</span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">{item.marks}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <Badge className="mb-4 bg-teal-500/10 text-teal-500 dark:bg-teal-400/10 dark:text-teal-400">
                Contact
              </Badge>
              <h2 className="text-3xl font-bold mb-4">Let's Talk</h2>
              <p className="text-gray-600 dark:text-gray-300">
                Interested in working together or have any questions?
              </p>
            </div>

            <div className="max-w-5xl mx-auto">
              <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 overflow-hidden">
                <div className="grid md:grid-cols-5">
                  <div className="md:col-span-2 bg-gradient-to-br from-teal-500 to-indigo-500 p-8 text-white">
                    <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                    <p className="mb-8 opacity-90">
                      Fill out the form and I'll get back to you as soon as possible.
                    </p>

                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-full bg-white/20">
                          <Mail size={20} />
                        </div>
                        <span>alexander.app98@gmail.com</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-full bg-white/20">
                          <Github size={20} />
                        </div>
                        <span>https://github.com/Alexander-app</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-full bg-white/20">
                          <Linkedin size={20} />
                        </div>
                        <span></span>
                      </div>
                    </div>

                    <div className="absolute bottom-8 left-8 right-8 opacity-10">
                      <Code size={180} />
                    </div>
                  </div>

                  <div className="md:col-span-3 p-8">
                    <form onSubmit={handleSubmitContact} className="space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300"
                          >
                            Name
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300"
                          >
                            Email
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400"
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="subject"
                          className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300"
                        >
                          Subject
                        </label>
                        <input
                          type="text"
                          id="subject"
                          name="subject"
                          required
                          className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="message"
                          className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300"
                        >
                          Message
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400"
                        />
                      </div>
                      <Button type="submit" className="w-full bg-gradient-to-r from-teal-500 to-indigo-500 hover:from-teal-600 hover:to-indigo-600 text-white border-0">
                        Send Message
                      </Button>
                    </form>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-200 dark:border-gray-800 mt-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-indigo-500 flex items-center justify-center text-white font-bold">
                TA
              </div>
              <span className="font-bold">ALEXANDER ZMYEWSKI</span>
            </div>

            <div className="text-gray-500 dark:text-gray-400 text-sm">
              &copy; {new Date().getFullYear()}ALEXANDER ZMYEWSKI. All rights reserved.
            </div>

            <div className="flex gap-4 mt-4 md:mt-0">
              <a
                href="https://github.com/Alexander-app"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github size={20} />
              </a>
              <a
                href=""
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:alexander.app98@gmail.com"
                className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:text-teal-500 dark:hover:text-teal-400 transition-colors"
                aria-label="Send Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
