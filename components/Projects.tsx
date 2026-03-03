'use client';

import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: "Education Management System",
    role: "Fullstack Developer",
    period: "09/2025 - 12/2025",
    environment: "Graduation Project (Capstone Project)",
    teamSize: "5 members",
    description: "An online education management system integrating AI tutoring, automated grading system (Piston), real-time chat, and online payment. The backend provides RESTful APIs and handles core business logic.",
    responsibilities: [
      "Built RESTful APIs using ASP.NET Core Web API",
      "Designed and managed database using Entity Framework Core and SQL Server",
      "Implemented authentication and authorization using JWT",
      "Integrated real-time chat using SignalR",
      "Developed user interfaces using ReactJS functional components",
      "Built responsive UI with Tailwind CSS"
    ],
    technologies: ["ASP.NET Core 8.0", "EF Core", "SignalR", "JWT", "Docker", "Swagger", "React", "Tailwind CSS", "Axios", "SQL Server"],
    link: "https://github.com/DrDYNew/F-Education-Management-System",
  },
  {
    id: 2,
    title: "Hotel Management System",
    role: "Fullstack Developer (.NET)",
    period: "01/2025 - 02/2025",
    environment: "Personal Project",
    teamSize: "1 (solo)",
    description: "A hotel management website with features such as online room booking, room search, payment processing, service management, invoices, and revenue reports.",
    responsibilities: [
      "Designed database schema and relationships using SQL Server",
      "Built backend business logic for booking, payment, room, service, and invoice management",
      "Developed backend using ASP.NET Core MVC and Entity Framework Core",
      "Implemented authentication with Google OAuth and role-based authorization",
      "Optimized database queries and system logic",
      "Independently developed and completed the entire system from database, backend to UI using C# .NET"
    ],
    technologies: ["ASP.NET Core MVC 8.0", "C#", "Entity Framework Core", "SQL Server", "Bootstrap", "AJAX", "Google OAuth 2.0", "MailKit"],
    link: "https://github.com/hai271103/HotelManagement.git",
  },
  {
    id: 3,
    title: "Booking Flight System",
    role: "Backend Developer (.NET)",
    period: "01/2025 - 02/2025",
    environment: "Team Project",
    teamSize: "4 members",
    description: "A flight booking system allowing users to search flights, book tickets, make online payments, manage complaints and feedback, and support multi-role authorization.",
    responsibilities: [
      "Designed and developed RESTful APIs using ASP.NET Core Web API",
      "Implemented booking and payment logic (PayOS/VNPay integration)",
      "Designed database schema and handled data using Entity Framework Core",
      "Implemented JWT-based authentication and role-based authorization",
      "Tested APIs using Postman and collaborated closely with frontend team"
    ],
    technologies: ["ASP.NET Core 8.0", "Web API", "EF Core", "Repository Pattern", "JWT", "SQL Server", "Razor Views", "Bootstrap", "PayOS/VNPay"],
    link: "https://github.com/vuvien07/PRN232_BookingFlight_Group4",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My Projects
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A selection of real-world projects I've built during my career and personal development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-gray-50 dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all flex flex-col"
            >
              <div className="p-6 flex-1 flex flex-col">
                {/* Project Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {project.title}
                </h3>
                <div className="mb-3 space-y-1">
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                    {project.role}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {project.period} • {project.environment}
                  </p>
                  {project.teamSize && (
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Team Size: {project.teamSize}
                    </p>
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                  {project.description}
                </p>

                {/* Responsibilities */}
                {project.responsibilities && project.responsibilities.length > 0 && (
                  <div className="mb-4">
                    <h5 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Key Responsibilities:</h5>
                    <ul className="space-y-1">
                      {project.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start text-xs text-gray-600 dark:text-gray-400">
                          <svg className="w-4 h-4 text-blue-600 dark:text-blue-400 mr-1.5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded-full border border-gray-200 dark:border-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* View Details Link */}
                <div className="mt-auto">
                  {project.link !== "#" ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-blue-600 dark:text-blue-400 font-medium hover:underline"
                    >
                      View on GitHub
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  ) : (
                    <span className="text-gray-400 dark:text-gray-500 text-sm">
                      In Progress
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
