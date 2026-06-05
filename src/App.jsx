import {
  FaGithub, FaLinkedin, FaEnvelope, FaFileDownload
} from "react-icons/fa";
function App() {
  return (
    <div>
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-lg border-b border-orange-100 shadow-sm">

        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">

          {/* Logo / Branding */}
          <a href="#hero" className="group">
            <h1 className="text-xl font-bold text-[#4b1f3a] group-hover:text-[#d97757] transition">
              Vittal Reddy
            </h1>

            {/* <p className="text-xs text-gray-500 tracking-wide">
        Java Backend Developer
      </p> */}
          </a>

          {/* Navigation */}
          <ul className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-700">

            <li>
              <a href="#about" className="relative group">
                About
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#d97757] transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>

            <li>
              <a href="#experience" className="relative group">
                Experience
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#d97757] transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>

            <li>
              <a href="#projects" className="relative group">
                Projects
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#d97757] transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>

            <li>
              <a href="#skills" className="relative group">
                Skills
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#d97757] transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>

            <li>
              <a href="#contact" className="relative group">
                Contact
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#d97757] transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>

          </ul>

          {/* Resume Button */}
          <a
            href="/resume/Vittal_Reddy_Java_Backend_Developer_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="
        bg-[#4b1f3a]
        text-white
        px-6
        py-3
        rounded-full
        text-sm
        font-medium
        shadow-lg
        hover:bg-[#6d2d4f]
        hover:scale-105
        transition-all
        duration-300
      "
          >
            Resume
          </a>

        </div>

      </nav>
      <section
        id="hero"
        className="min-h-screen bg-gradient-to-br from-[#4b1f3a] via-[#6d2d4f] to-[#d97757] flex items-center px-6 pt-10 text-white"
      >
        <div className="max-w-7xl mx-auto w-full">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Content */}
            <div>

              <p className="uppercase tracking-[8px] text-orange-200 text-sm">
                Hello, I'm
              </p>

              <h1 className="mt-4 text-5xl md:text-7xl font-black leading-tight">
                <span className="text-white">Vittal </span>
                <span className="text-orange-300">Reddy</span>
              </h1>

              <h2 className="mt-6 text-2xl md:text-4xl font-semibold text-orange-100">
                Java Backend Developer
              </h2>

              <p className="mt-8 text-lg md:text-xl leading-9 text-gray-200 max-w-2xl">
                Building enterprise-grade backend systems for government-scale
                applications using Java, Spring Boot, Microservices, Kafka,
                AWS and SQL Server.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 mt-10">

                <a
                  href="#projects"
                  className="bg-white text-[#4b1f3a] px-7 py-3 rounded-full font-semibold hover:scale-105 transition duration-300"
                >
                  View Projects
                </a>

                <a
                  href="/resume/Vittal_Reddy_Java_Backend_Developer_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white/30 px-7 py-3 rounded-full hover:bg-white/10 transition duration-300"
                >
                  View Resume
                </a>

              </div>

            </div>

            {/* Right Card */}
            <div className="flex justify-center lg:justify-end">

              <div className="
          w-full
          max-w-md
          bg-white/10
          backdrop-blur-xl
          border
          border-white/20
          rounded-3xl
          p-8
          shadow-2xl
        ">

                <p className="uppercase tracking-[4px] text-orange-200 text-xs">
                  Current Position
                </p>

                <h3 className="text-3xl font-bold mt-3">
                  Software Engineer
                </h3>

                <p className="text-gray-300 mt-2">
                  APT Online Limited
                </p>

                <div className="w-full h-[1px] bg-white/20 my-6"></div>

                <div className="grid grid-cols-2 gap-6">

                  <div>
                    <h4 className="text-3xl font-bold text-orange-300">
                      4+
                    </h4>

                    <p className="text-sm text-gray-300 mt-1">
                      Years Experience
                    </p>
                  </div>

                  <div>
                    <h4 className="text-3xl font-bold text-orange-300">
                      3
                    </h4>

                    <p className="text-sm text-gray-300 mt-1">
                      Enterprise Projects
                    </p>
                  </div>

                </div>

                <div className="w-full h-[1px] bg-white/20 my-6"></div>

                <div className="flex flex-wrap gap-3">

                  {[
                    "Java",
                    "Spring Boot",
                    "Microservices",
                    "Kafka",
                    "AWS",
                    "SQL Server"
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="
                  px-3
                  py-2
                  rounded-full
                  bg-white/10
                  border
                  border-white/10
                  text-sm
                "
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>
      <section
        id="about"
        className="bg-[#f8f4f1] py-8 px-4"
      >
        <div className="max-w-7xl mx-auto">

          {/* Section Header */}
          <p className="uppercase tracking-[6px] text-orange-400 text-sm">
            Who I Am
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-3 text-[#1f2937]">
            About Me
          </h2>

          <div className="w-24 h-1 bg-[#d97757] mt-6 mb-12 rounded-full"></div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Left Content */}
            <div>

              <p className="text-lg leading-9 text-gray-700">
                I enjoy solving complex backend challenges and building
                reliable systems that scale efficiently.
              </p>

              <p className="text-lg leading-9 text-gray-700 mt-6">
                Over the past 4+ years, I've contributed to enterprise and
                government-scale applications, working across REST APIs,
                microservices, event-driven architectures and cloud deployments.
              </p>

              <p className="text-lg leading-9 text-gray-700 mt-6">
                My focus is not just writing code, but designing maintainable,
                secure and high-performance solutions that create real business
                impact.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">

                <div>
                  <h3 className="text-4xl font-bold text-[#d97757]">
                    4+
                  </h3>

                  <p className="text-gray-600 text-sm mt-2">
                    Years Experience
                  </p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold text-[#d97757]">
                    3
                  </h3>

                  <p className="text-gray-600 text-sm mt-2">
                    Enterprise Projects
                  </p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold text-[#d97757]">
                    20%
                  </h3>

                  <p className="text-gray-600 text-sm mt-2">
                    Performance Gain
                  </p>
                </div>

              </div>

            </div>

            {/* Right Side Cards */}
            <div className="space-y-6">

              <div
                className="
            bg-white
            rounded-2xl
            p-8
            border border-orange-100
            hover:-translate-y-1
            hover:shadow-xl
            transition-all duration-300
          "
              >
                <h3 className="text-2xl font-semibold text-[#4b1f3a]">
                  Backend Development
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  Designing secure and scalable APIs using Java,
                  Spring Boot and modern backend development practices.
                </p>
              </div>

              <div
                className="
            bg-white
            rounded-2xl
            p-8
            border border-orange-100
            hover:-translate-y-1
            hover:shadow-xl
            transition-all duration-300
          "
              >
                <h3 className="text-2xl font-semibold text-[#4b1f3a]">
                  Distributed Systems
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  Building microservices and event-driven architectures
                  using Kafka, REST APIs and scalable integration patterns.
                </p>
              </div>

              <div
                className="
            bg-white
            rounded-2xl
            p-8
            border border-orange-100
            hover:-translate-y-1
            hover:shadow-xl
            transition-all duration-300
          "
              >
                <h3 className="text-2xl font-semibold text-[#4b1f3a]">
                  Cloud & Deployment
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  Deploying and maintaining production applications
                  using AWS, Docker and CI/CD pipelines.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>
      <section
        id="experience"
        className="bg-white py-6 px-4"
      >
        <div className="max-w-6xl mx-auto">

          
          {/* Section Header */}
          <p className="uppercase tracking-[6px] text-orange-400 text-sm">
            Experience
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-3 text-[#1f2937]">
            Work Experience
          </h2>

          <div className="w-24 h-1 bg-[#d97757] mt-6 mb-14 rounded-full"></div>

          {/* Experience Card */}
          <div
            className="
    bg-[#f8f4f1]
    rounded-3xl
    p-10
    border border-orange-100
    shadow-sm
    hover:shadow-xl
    transition-all duration-300
  "
          >

            {/* Top Section */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

              <div>
                <h3 className="text-3xl font-bold text-[#4b1f3a]">
                  Software Engineer
                </h3>

                <p className="text-lg text-orange-500 mt-2">
                  APT Online Limited
                </p>
              </div>

              <div className="text-gray-600 font-medium">
                March 2022 – Present
              </div>

            </div>

            {/* Description */}
            <p className="mt-8 text-lg leading-8 text-gray-700">
              Contributing to government-scale digital platforms by building
              scalable backend systems, secure REST APIs and event-driven
              applications using Java, Spring Boot, Kafka and AWS.
            </p>

            {/* Key Contributions */}
            <div className="mt-10">

              <h4 className="text-xl font-semibold text-[#4b1f3a] mb-5">
                Key Contributions
              </h4>

              <div className="grid md:grid-cols-2 gap-4 text-gray-700">

                <div>
                  ✓ Developed scalable REST APIs using Spring Boot
                </div>

                <div>
                  ✓ Built microservices for enterprise applications
                </div>

                <div>
                  ✓ Implemented Kafka-based event processing
                </div>

                <div>
                  ✓ Optimized SQL queries improving performance
                </div>

                <div>
                  ✓ Developed secure RBAC authorization modules
                </div>

                <div>
                  ✓ Contributed to AWS deployments and cloud solutions
                </div>

                <div>
                  ✓ Troubleshot production issues and root cause analysis
                </div>

                <div>
                  ✓ Collaborated across teams in Agile development
                </div>

              </div>

            </div>

            {/* Technologies */}
            <div className="mt-10">

              <h4 className="text-xl font-semibold text-[#4b1f3a] mb-5">
                Technologies
              </h4>

              <div className="flex flex-wrap gap-3">

                {[
                  "Java",
                  "Spring Boot",
                  "Microservices",
                  "Kafka",
                  "AWS",
                  "Docker",
                  "SQL Server",
                  "Git",
                  "Jenkins",
                  "REST APIs"
                ].map((tech) => (
                  <span
                    key={tech}
                    className="
            px-4
            py-2
            bg-white
            rounded-full
            border
            border-orange-100
            text-sm
            font-medium
          "
                  >
                    {tech}
                  </span>
                ))}

              </div>

            </div>

          </div>


        </div>
      </section>
      <section
        id="projects"
        className="bg-white py-8 px-4"
      >
        <div className="max-w-7xl mx-auto">

          
          {/* Heading */}
          <p className="uppercase tracking-[6px] text-orange-400 text-sm">
            Selected Work
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-3 text-[#1f2937]">
            Projects I've Built
          </h2>

          <div className="w-24 h-1 bg-[#d97757] mt-6 mb-14 rounded-full"></div>

          {/* Featured Project */}
          <div className="
  bg-[#f8f4f1]
  rounded-3xl
  p-10
  border border-orange-100
  shadow-sm
  hover:shadow-xl
  transition-all duration-300
">

            <span className="
    inline-block
    bg-orange-100
    text-orange-600
    text-xs
    font-semibold
    px-4
    py-2
    rounded-full
  ">
              FEATURED PROJECT
            </span>

            <h3 className="text-4xl font-bold text-[#4b1f3a] mt-6">
              Payroll Management System
            </h3>

            <p className="text-orange-500 font-medium mt-3">
              Government of Telangana
            </p>

            <p className="text-gray-600 mt-6 text-lg leading-8 max-w-4xl">
              Enterprise payroll platform built using microservices architecture
              for employee management, salary processing and reporting.
              Designed scalable backend services, event-driven workflows and
              secure access control mechanisms.
            </p>

            {/* Metrics */}
            <div className="grid md:grid-cols-3 gap-8 mt-10">

              <div>
                <h4 className="text-3xl font-bold text-[#d97757]">
                  Kafka
                </h4>

                <p className="text-gray-600 mt-2">
                  Event-Driven Communication
                </p>
              </div>

              <div>
                <h4 className="text-3xl font-bold text-[#d97757]">
                  AWS
                </h4>

                <p className="text-gray-600 mt-2">
                  Cloud Deployment
                </p>
              </div>

              <div>
                <h4 className="text-3xl font-bold text-[#d97757]">
                  20%
                </h4>

                <p className="text-gray-600 mt-2">
                  Query Optimization
                </p>
              </div>

            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-3 mt-8">

              {[
                "Spring Boot",
                "Microservices",
                "Kafka",
                "AWS",
                "Docker",
                "SQL Server"
              ].map((tech) => (
                <span
                  key={tech}
                  className="
          px-4 py-2
          bg-white
          rounded-full
          border
          text-sm
        "
                >
                  {tech}
                </span>
              ))}

            </div>

            {/* Highlights */}
            <ul className="mt-8 grid md:grid-cols-2 gap-4 text-gray-700">

              <li>
                ✓ Developed scalable payroll microservices
              </li>

              <li>
                ✓ Implemented Kafka-based asynchronous workflows
              </li>

              <li>
                ✓ Built secure role-based access controls
              </li>

              <li>
                ✓ Optimized SQL queries improving response time
              </li>

            </ul>

          </div>

          {/* Secondary Projects */}
          <div className="grid md:grid-cols-2 gap-8 mt-10">

            {/* CCE */}
            <div className="
    bg-[#f8f4f1]
    rounded-3xl
    p-8
    border border-orange-100
    hover:-translate-y-1
    hover:shadow-xl
    transition-all duration-300
  ">

              <h3 className="text-2xl font-bold text-[#4b1f3a]">
                CCE
              </h3>

              <p className="text-orange-500 mt-2">
                Continuous and Comprehensive Evaluation
              </p>

              <p className="text-gray-600 mt-5 leading-7">
                Student evaluation platform supporting grading workflows,
                academic reporting and performance tracking.
              </p>

              <div className="flex flex-wrap gap-2 mt-5">

                {[
                  "Java",
                  "Spring MVC",
                  "SQL Server"
                ].map((tech) => (
                  <span
                    key={tech}
                    className="
            px-3 py-1
            bg-white
            rounded-full
            border
            text-sm
          "
                  >
                    {tech}
                  </span>
                ))}

              </div>

            </div>

            {/* ISMS */}
            <div className="
    bg-[#f8f4f1]
    rounded-3xl
    p-8
    border border-orange-100
    hover:-translate-y-1
    hover:shadow-xl
    transition-all duration-300
  ">

              <h3 className="text-2xl font-bold text-[#4b1f3a]">
                ISMS
              </h3>

              <p className="text-orange-500 mt-2">
                Integrated School Management System
              </p>

              <p className="text-gray-600 mt-5 leading-7">
                School administration platform supporting enrollment,
                attendance tracking and academic operations.
              </p>

              <div className="flex flex-wrap gap-2 mt-5">

                {[
                  "Java",
                  "Spring MVC",
                  "SQL Server"
                ].map((tech) => (
                  <span
                    key={tech}
                    className="
            px-3 py-1
            bg-white
            rounded-full
            border
            text-sm
          "
                  >
                    {tech}
                  </span>
                ))}

              </div>

            </div>

          </div>


        </div>
      </section>

      {/* <section
        id="architecture"
        className="bg-[#f8f4f1] py-24 px-6"
      >
        <div className="max-w-6xl mx-auto">

          
          <p className="uppercase tracking-[6px] text-orange-400 text-sm">
            Architecture
          </p>

          <h2 className="text-5xl font-bold mt-2 text-[#1f2937]">
            How I Build Scalable Systems
          </h2>

          <div className="w-full h-[1px] bg-orange-200 my-8"></div>

          <p className="text-lg text-gray-600 max-w-3xl mb-16">
            A simplified architecture pattern I frequently work with while
            building enterprise-grade backend applications using Spring Boot,
            Microservices, Kafka and AWS.
          </p>

         
          <div className="flex flex-col items-center">

            <div className="bg-white shadow-md rounded-xl px-8 py-4 w-64 text-center">
              <h3 className="font-semibold text-[#4b1f3a]">
                Client Applications
              </h3>
            </div>

            <div className="text-3xl text-orange-500 my-4">↓</div>

            <div className="bg-white shadow-md rounded-xl px-8 py-4 w-64 text-center">
              <h3 className="font-semibold text-[#4b1f3a]">
                API Gateway
              </h3>
            </div>

            <div className="text-3xl text-orange-500 my-4">↓</div>

            
            <div className="grid md:grid-cols-3 gap-6">

              <div className="bg-white rounded-xl p-6 shadow-md text-center">
                <h3 className="font-semibold text-[#4b1f3a]">
                  Employee Service
                </h3>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md text-center">
                <h3 className="font-semibold text-[#4b1f3a]">
                  Payroll Service
                </h3>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md text-center">
                <h3 className="font-semibold text-[#4b1f3a]">
                  Reporting Service
                </h3>
              </div>

            </div>

            <div className="text-3xl text-orange-500 my-4">↓</div>

            <div className="bg-white shadow-md rounded-xl px-8 py-4 w-64 text-center">
              <h3 className="font-semibold text-[#4b1f3a]">
                Apache Kafka
              </h3>
            </div>

            <div className="text-3xl text-orange-500 my-4">↓</div>

            <div className="bg-white shadow-md rounded-xl px-8 py-4 w-64 text-center">
              <h3 className="font-semibold text-[#4b1f3a]">
                SQL Server Database
              </h3>
            </div>

            <div className="text-3xl text-orange-500 my-4">↓</div>

            <div className="bg-white shadow-md rounded-xl px-8 py-4 w-64 text-center">
              <h3 className="font-semibold text-[#4b1f3a]">
                AWS Cloud Infrastructure
              </h3>
            </div>

          </div>

        </div>
      </section> */}
      

      <section
        id="skills"
        className="bg-[#f8f4f1] py-6 px-4"
      >
        <div className="max-w-7xl mx-auto">

          <p className="uppercase tracking-[6px] text-orange-400 text-sm">
            Expertise
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-3 text-[#1f2937]">
            Technical Skills
          </h2>

          <div className="w-24 h-1 bg-[#d97757] mt-6 mb-14 rounded-full"></div>

          <div className="grid md:grid-cols-2 gap-8">

            {/* Backend */}
            <div className="bg-white rounded-3xl p-8 border border-orange-100 hover:shadow-xl transition-all">

              <h3 className="text-2xl font-bold text-[#4b1f3a]">
                Backend Engineering
              </h3>

              <p className="text-gray-600 mt-3">
                Building scalable backend applications using Java and Spring technologies.
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                {[
                  "Java",
                  "Spring Boot",
                  "Spring MVC",
                  "Spring Security",
                  "Hibernate",
                  "JPA"
                ].map(skill => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-[#f8f4f1] rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>

            {/* Microservices */}
            <div className="bg-white rounded-3xl p-8 border border-orange-100 hover:shadow-xl transition-all">

              <h3 className="text-2xl font-bold text-[#4b1f3a]">
                Microservices & Integration
              </h3>

              <p className="text-gray-600 mt-3">
                Designing distributed systems and event-driven architectures.
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                {[
                  "Microservices",
                  "REST APIs",
                  "Kafka",
                  "Event Driven",
                  "Distributed Systems"
                ].map(skill => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-[#f8f4f1] rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>

            {/* Database */}
            <div className="bg-white rounded-3xl p-8 border border-orange-100 hover:shadow-xl transition-all">

              <h3 className="text-2xl font-bold text-[#4b1f3a]">
                Database Technologies
              </h3>

              <p className="text-gray-600 mt-3">
                Optimizing data access and performance for enterprise systems.
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                {[
                  "SQL Server",
                  "MySQL",
                  "Query Optimization",
                  "Indexing"
                ].map(skill => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-[#f8f4f1] rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>

            {/* Cloud */}
            <div className="bg-white rounded-3xl p-8 border border-orange-100 hover:shadow-xl transition-all">

              <h3 className="text-2xl font-bold text-[#4b1f3a]">
                Cloud & DevOps
              </h3>

              <p className="text-gray-600 mt-3">
                Deploying and maintaining reliable production environments.
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                {[
                  "AWS",
                  "Docker",
                  "Jenkins",
                  "CI/CD",
                  "Git"
                ].map(skill => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-[#f8f4f1] rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>

          </div>

        </div>
      </section>

      <section
        id="contact"
        className="bg-[#1f1720] py-8 px-6 text-white"
      >
        <div className="max-w-4xl mx-auto text-center">

          <p className="uppercase tracking-[6px] text-orange-400 text-sm">
            Contact
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-4">
           Open to New Opportunities
          </h2>

          <p className="mt-8 text-lg leading-9 text-gray-300 max-w-2xl mx-auto">
            I'm a Java Backend Engineer with experience building
            enterprise applications using Spring Boot, Microservices,
            Kafka and AWS.
            <br /><br />
            If you'd like to discuss an opportunity, collaboration
            or project, feel free to reach out.
          </p>

          {/* Main CTA */}
          <a
            href="mailto:vittalreddy012@gmail.com"
            className="
        inline-flex
        items-center
        gap-3
        mt-12
        bg-[#d97757]
        px-8
        py-4
        rounded-full
        font-medium
        hover:bg-[#c86546]
        transition
      "
          >
            <FaEnvelope />
            Get In Touch
          </a>

          {/* Links */}
          <div className="flex justify-center gap-8 mt-12">

            <a
              href="https://www.linkedin.com/in/vittalreddy"
              target="_blank"
              rel="noreferrer"
              className="text-gray-300 hover:text-white transition"
            >
              <FaLinkedin size={28} />
            </a>

            <a
              href="https://github.com/YOUR_GITHUB_USERNAME"
              target="_blank"
              rel="noreferrer"
              className="text-gray-300 hover:text-white transition"
            >
              <FaGithub size={28} />
            </a>

            <a
              href="/resume/Vittal_Reddy_Java_Backend_Developer_Resume.pdf"
              download
              className="text-gray-300 hover:text-white transition"
            >
              <FaFileDownload size={28} />
            </a>

          </div>

        </div>
      </section>
      <footer className="bg-[#1f1720] text-gray-400 py-6">
        <div className="max-w-6xl mx-auto px-6">

          <div className="flex flex-col md:flex-row justify-between items-center gap-8">

            {/* Brand */}
            <div className="text-center md:text-left">
              <h3 className="text-white text-xl font-bold">
                Vittal Reddy
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                Java Backend Developer
              </p>
            </div>

            {/* Navigation */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">

              <a
                href="#about"
                className="hover:text-orange-400 transition"
              >
                About
              </a>

              <a
                href="#experience"
                className="hover:text-orange-400 transition"
              >
                Experience
              </a>

              <a
                href="#projects"
                className="hover:text-orange-400 transition"
              >
                Projects
              </a>

              <a
                href="#skills"
                className="hover:text-orange-400 transition"
              >
                Skills
              </a>

              <a
                href="#contact"
                className="hover:text-orange-400 transition"
              >
                Contact
              </a>

            </div>

            {/* Socials */}
            <div className="flex gap-5">

              <a
                href="https://www.linkedin.com/in/vittalreddy"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition"
              >
                <FaLinkedin size={20} />
              </a>

              <a
                href="https://github.com/YOUR_GITHUB_USERNAME"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="mailto:vittalreddy012@gmail.com"
                className="hover:text-white transition"
              >
                <FaEnvelope size={20} />
              </a>

            </div>

          </div>

          {/* Bottom Line */}
          <div className="border-t border-white/10 mt-10 pt-6 text-center">

            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} Vittal Reddy. All rights reserved.
            </p>

          </div>

        </div>
      </footer>
    </div>
  );
}

export default App;