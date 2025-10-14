import { motion } from "framer-motion";
import { Download, Award, Users, Coffee, Code2 } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Award, value: "10+", label: "Years Experience" },
    { icon: Users, value: "100+", label: "Projects Completed" },
    { icon: Coffee, value: "2000+", label: "Cups of Coffee" },
    { icon: Code2, value: "500K+", label: "Lines of Code" },
  ];

  const experiences = [
    {
      title: "Lead Developer - Java 17 & Spring Security & Azure & OAuth2.0",
      company: "ABN AMRO Bank N.V.",
      period: "May 2022 - Present (3 years 6 months)",
      location: "Amsterdam, North Holland, Netherlands",
      description:
        "Mentor Java, Azure, Best practices to team members. Review technical solutions and code. Ownership and speed up team in technical aspects. Provide secure solutions with latest open source frameworks.",
    },
    {
      title: "IT Development Engineer III",
      company: "ABN AMRO Bank N.V.",
      period: "November 2020 - May 2022 (1 year 7 months)",
      location: "Amsterdam-Zuidoost, North Holland, Netherlands",
      description:
        "Development of new features with latest frameworks. Migration from on-premise to Azure Cloud. Modified Monolithic apps with Cloud native apps (Spring Boot) + Java 11. Designing technical solutions on Azure cloud.",
    },
    {
      title: "Full Stack Java Developer",
      company: "KPN",
      period: "April 2019 - October 2020 (1 year 7 months)",
      location: "Amsterdam Area, Netherlands",
      description:
        "Worked as senior developer in DevOps team. Cloud native application design (Java) with Angular. Designed Monitoring tools SBA (Spring Boot Admin). Migration activity from on-premise to public data center.",
    },
    {
      title: "Technology Analyst (Sr. Java Developer)",
      company: "Infosys",
      period: "December 2016 - March 2019 (2 years 4 months)",
      location: "Amsterdam-Noordoost, North Holland, Netherlands",
      description:
        "Acted as lead developer identifying best solutions. Involved in design and architecture of applications. Participation in requirement and solution discussions. Volunteer in CI/CD and Software Security.",
    },
    {
      title: "Technology Analyst",
      company: "Infosys",
      period: "October 2015 - December 2016 (1 year 3 months)",
      location: "Pune, India",
      description:
        "Platform Simplification application for trade ESMA specific region based processing. Real-time processing system using Apache Storm framework for trade consumption via topics and queues.",
    },
    {
      title: "Sr. Software Engineer",
      company: "Infosys",
      period: "July 2014 - October 2015 (1 year 4 months)",
      location: "Pune, Maharashtra, India",
      description:
        "Sr. Software Developer for onboarding Australia and Singapore regulatory reporting on existing Dodd-Frank Regulatory Reporting Solution for OTC Derivatives domain.",
    },
  ];

  return (
    <section id="about" className="section-padding bg-dark-800">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image and Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Profile Image */}
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative w-80 h-80 mx-auto lg:mx-0"
              >
                <div className="w-full h-full bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl p-1">
                  <div className="w-full h-full bg-gradient-to-br from-dark-800 to-dark-900 rounded-2xl overflow-hidden relative">
                    {/* Professional Background Pattern */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-transparent to-secondary-900/20"></div>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]"></div>

                    {/* Profile Image */}
                    <img
                      src="/images/profile.jpg"
                      alt="Jitendra Singh Pal - Lead Java Developer"
                      className="w-full h-full object-cover object-center"
                      style={{
                        filter: "contrast(1.1) brightness(1.05) saturate(1.1)",
                      }}
                      onLoad={(e) => {
                        // Check if image is actually loaded (not empty)
                        if (
                          e.target.naturalWidth === 0 ||
                          e.target.naturalHeight === 0
                        ) {
                          e.target.style.display = "none";
                          e.target.nextElementSibling.style.display = "flex";
                        }
                      }}
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.nextElementSibling.style.display = "flex";
                      }}
                    />
                    {/* Fallback when image is not available */}
                    <div
                      className="w-full h-full flex items-center justify-center text-6xl text-primary-400"
                      style={{ display: "none" }}
                    >
                      👨‍💻
                    </div>

                    {/* Professional Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900/30 via-transparent to-transparent"></div>
                  </div>
                </div>
                {/* Floating elements */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -top-4 -right-4 w-16 h-16 bg-primary-500/20 rounded-full flex items-center justify-center"
                >
                  <Code2 className="w-8 h-8 text-primary-400" />
                </motion.div>
              </motion.div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-dark-700/50 backdrop-blur-sm border border-dark-600 rounded-lg p-4 text-center card-hover"
                >
                  <stat.icon className="w-8 h-8 text-primary-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold text-white mb-4"
              >
                About <span className="gradient-text">Me</span>
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-4 text-gray-300 leading-relaxed"
              >
                <p>
                  I'm a passionate Lead Java Developer with over 10 years of
                  experience building secure, scalable enterprise solutions for
                  the banking and financial sector. My expertise spans across
                  Java 17, Spring Security, Azure Cloud, and OAuth2.0
                  technologies.
                </p>

                <p>
                  I specialize in architecting cloud-native applications,
                  implementing security frameworks, and migrating legacy systems
                  to modern cloud infrastructure. I've successfully led teams at
                  ABN AMRO Bank, KPN, and Infosys, delivering critical financial
                  applications.
                </p>

                <p>
                  When I'm not coding, I enjoy mentoring team members in Java
                  and Azure best practices, contributing to CI/CD improvements,
                  and staying updated with the latest technology trends.
                </p>
              </motion.div>
            </div>

            {/* Experience Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-xl font-semibold text-white mb-4">
                Experience
              </h3>
              <div className="space-y-4">
                {experiences.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="border-l-2 border-primary-500 pl-4 pb-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                      <h4 className="font-semibold text-white">{exp.title}</h4>
                      <span className="text-sm text-primary-400">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-primary-300 font-medium mb-1">
                      {exp.company}
                    </p>
                    {exp.location && (
                      <p className="text-gray-500 text-sm mb-2">
                        {exp.location}
                      </p>
                    )}
                    <p className="text-gray-400 text-sm">{exp.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Download Resume Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center space-x-2"
                onClick={() => {
                  // This would trigger a download of your resume
                  console.log("Download resume");
                }}
              >
                <Download className="w-5 h-5" />
                <span>Download Resume</span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
