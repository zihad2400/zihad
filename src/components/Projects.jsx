'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FiExternalLink, FiGithub, FiArrowRight } from 'react-icons/fi'
import tile from "../../public/Digitools.png"
import dragon from "../../public/EnglishJanala.png"
import cricket from "../../public/PayooApp.png"
import keenkeper from "../../public/JobTracker.png"
import digi from "../../public/GithubTraker.png"
import book from "../../public/Teacweb.png"

const projects = [
  {
    title: "Digi Tools",
    desc: "DigiTools delivers a seamless experience with high-speed tools designed to simplify your daily digital tasks.",
    tags: [ "Tailwind","Netlify","React.js","DaisyUi","MongoDB"],
    link: "https://digitools-platform-zihad.netlify.app/",
    gitlink :"https://github.com/zihad2400/digi-tools",
    image: tile
  },
  {
    title: "English Janala",
    desc: "English Janala makes learning English simple, fun, and effective for every learner.",
    tags: ["Next.js", "Netlify", "API Integration","HeroUI"],
    link: "https://english-vocavolary-study-with-zihad.netlify.app/",
    gitlink :"https://github.com/zihad2400/English_Janala",
    image: dragon
  },
  {
    title: "Payoo App",
    desc: "A modern payment solution that lets you send, receive, and manage money instantly with full security.",
    tags: ["React", "Context API", "Netlify","DaisyUI"],
    link: "https://payoo-app-development.netlify.app/",
    gitlink :"https://github.com/zihad2400/Payo_App",
    image: cricket
  },
  {
    title: "Job Traker",
    desc: "A modern job tracking system designed to simplify job searching and application management.",
    tags: ["JavaScript", "CSS3", "Responsive"],
    link: "https://job-traker-project.netlify.app/",
    gitlink :"https://github.com/zihad2400/Job_Tracker",
    image: keenkeper
  },
  {
    title: "Github Issue Traker",
    desc: "A modern issue tracking solution for developers to manage workflows, tasks, and project progress effortlessly.",
    tags: ["HTML", "Java Script", "Netlify"],
    link: "https://github-issues-tracker-project.netlify.app/",
    gitlink :"https://github.com/zihad2400/GitHub-Issues-Tracker",
    image: digi
  },
  {
    title: "Teach Web",
    desc: "",
    tags: ["HTML", "CSS", "Responsive"],
    link: "https://teach-web-porject.netlify.app/",
    gitlink :"https://github.com/zihad2400/Teach-_Web",
    image: book
  }
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-gray-950 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter">
              Selected Works<span className="text-violet-500">.</span>
            </h2>
            <p className="text-gray-500 mt-4 max-w-md">
              A collection of projects where I blend design aesthetics with functional code.
            </p>
          </div>
          <motion.button 
            whileHover={{ x: 5 }}
            className="text-violet-400 font-bold flex items-center gap-2 uppercase text-xs tracking-widest"
          >
            View All Projects <FiArrowRight />
          </motion.button>
        </div>

        {/* Projects Grid: 1 col on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-gray-900 border border-white/5 rounded-3xl overflow-hidden hover:border-violet-500/30 transition-all duration-500 shadow-xl"
            >
              {/* Image Section */}
              <div className="relative aspect-video overflow-hidden">
                <Image 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noreferrer"
                    className="bg-violet-600 text-white p-4 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                  >
                    <FiExternalLink size={20} />
                  </a>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[9px] font-bold tracking-widest uppercase text-violet-400 bg-violet-500/10 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-xl font-bold text-white group-hover:text-violet-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mt-2 text-xs leading-relaxed line-clamp-2">
                  {project.desc}
                </p>

                <div className="mt-5 pt-5 border-t border-white/5 flex gap-4">
                   <a href={project.link} target="_blank" className="text-white/40 hover:text-white transition-colors">
                     <FiExternalLink size={18} />
                   </a>
                   <a href={project.gitlink} target="_blank" className="text-white/40 hover:text-white transition-colors">
                     <FiGithub size={18} />
                   </a>
                   
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}