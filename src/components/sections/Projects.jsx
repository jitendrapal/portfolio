import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Eye, Code, Database, Globe } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Microservices Platform",
      description:
        "A scalable e-commerce platform built with microservices architecture using Spring Boot, React, and AWS. Features include user management, product catalog, order processing, and payment integration.",
      image: "🛒",
      technologies: [
        "Java",
        "Spring Boot",
        "React",
        "PostgreSQL",
        "AWS",
        "Docker",
      ],
      category: "Full Stack",
      github: "https://github.com",
      live: "https://demo.example.com",
      featured: true,
    },
    {
      id: 2,
      title: "Real-time Analytics Dashboard",
      description:
        "A comprehensive analytics dashboard for monitoring business metrics in real-time. Built with Angular, Spring Boot, and WebSocket for live data updates.",
      image: "📊",
      technologies: [
        "Angular",
        "TypeScript",
        "Spring Boot",
        "WebSocket",
        "MongoDB",
      ],
      category: "Frontend",
      github: "https://github.com",
      live: "https://demo.example.com",
      featured: true,
    },
    {
      id: 3,
      title: "Task Management API",
      description:
        "RESTful API for task management with advanced features like role-based access control, file uploads, and email notifications. Includes comprehensive API documentation.",
      image: "📋",
      technologies: ["Java", "Spring Boot", "JWT", "MySQL", "Swagger"],
      category: "Backend",
      github: "https://github.com",
      live: null,
      featured: false,
    },
    {
      id: 4,
      title: "Social Media App",
      description:
        "A modern social media application with features like posts, comments, likes, and real-time messaging. Built with React and Node.js.",
      image: "📱",
      technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Tailwind"],
      category: "Full Stack",
      github: "https://github.com",
      live: "https://demo.example.com",
      featured: false,
    },
    {
      id: 5,
      title: "Inventory Management System",
      description:
        "Enterprise-grade inventory management system with barcode scanning, automated reordering, and comprehensive reporting features.",
      image: "📦",
      technologies: [
        "Java",
        "Spring Boot",
        "Angular",
        "PostgreSQL",
        "JasperReports",
      ],
      category: "Enterprise",
      github: "https://github.com",
      live: null,
      featured: true,
    },
    {
      id: 6,
      title: "Weather Forecast App",
      description:
        "A beautiful weather application with location-based forecasts, interactive maps, and weather alerts. Features responsive design and PWA capabilities.",
      image: "🌤️",
      technologies: ["React", "PWA", "Weather API", "Geolocation", "Chart.js"],
      category: "Frontend",
      github: "https://github.com",
      live: "https://demo.example.com",
      featured: false,
    },
  ];

  const categories = ["All", "Full Stack", "Frontend", "Backend", "Enterprise"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="section-padding bg-dark-800">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            A showcase of my recent work and personal projects demonstrating
            various technologies and skills
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary-600 text-white"
                    : "bg-dark-700 text-gray-300 hover:bg-dark-600"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`bg-dark-700/50 backdrop-blur-sm border border-dark-600 rounded-xl overflow-hidden card-hover ${
                project.featured ? "lg:col-span-2" : ""
              }`}
            >
              {/* Project Image/Icon */}
              <div className="relative h-48 bg-gradient-to-br from-primary-600/20 to-secondary-600/20 flex items-center justify-center">
                <div className="text-6xl">{project.image}</div>
                {project.featured && (
                  <div className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <span className="text-xs bg-dark-600 text-primary-400 px-2 py-1 rounded">
                    {project.category}
                  </span>
                </div>

                <p className="text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-dark-600/50 border border-primary-500/30 rounded-full text-primary-300 text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 px-4 py-2 bg-dark-600 hover:bg-dark-500 text-gray-300 rounded-lg transition-colors duration-300"
                  >
                    <Github className="w-4 h-4" />
                    <span>Code</span>
                  </motion.a>

                  {project.live && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center space-x-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors duration-300"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 btn-secondary"
          >
            <Github className="w-5 h-5" />
            <span>View More on GitHub</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
