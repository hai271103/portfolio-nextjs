'use client';

import { motion } from 'framer-motion';

const skillsData = {
  "Backend": [
    { name: "C#", experience: "Core language" },
    { name: "ASP.NET Core MVC", experience: "Web framework" },
    { name: "ASP.NET Core Web API", experience: "RESTful APIs" },
    { name: "Entity Framework Core", experience: "ORM" },
    { name: "SQL Server", experience: "Database" },
    { name: "Repository Pattern", experience: "Design pattern" },
    { name: "JWT Auth", experience: "Security" },
    { name: "Google OAuth 2.0", experience: "Security" },
    { name: "LINQ", experience: "Query language" },
    { name: "Async/Await", experience: "Async programming" },
  ],
  "Frontend": [
    { name: "HTML", experience: "Markup" },
    { name: "CSS", experience: "Styling" },
    { name: "JavaScript", experience: "Programming" },
    { name: "ReactJS", experience: "Framework" },
    { name: "Functional Components", experience: "React patterns" },
    { name: "useState & useEffect", experience: "React hooks" },
    { name: "Bootstrap", experience: "CSS framework" },
    { name: "Tailwind CSS", experience: "Utility-first CSS" },
    { name: "Axios", experience: "API integration" },
  ],
  "Database & OOP": [
    { name: "Database Design", experience: "Schema design" },
    { name: "SQL Server", experience: "RDBMS" },
    { name: "OOP Principles", experience: "Programming paradigm" },
    { name: "Exception Handling", experience: "Error management" },
    { name: "Performance Optimization", experience: "System optimization" },
    { name: "Data Validation", experience: "Input validation" },
  ],
  "Tools & Technologies": [
    { name: "Git", experience: "Version control" },
    { name: "Docker", experience: "Containerization" },
    { name: "Swagger", experience: "API documentation" },
    { name: "Postman", experience: "API testing" },
    { name: "Visual Studio", experience: "IDE" },
    { name: "VS Code", experience: "Editor" },
  ],
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My Skills
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            I specialize in creating clean, efficient, and user-friendly web experiences 
            with a focus on modern technologies.
          </p>
        </motion.div>

        <div className="space-y-12">
          {Object.entries(skillsData).map(([category, skills], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                {category}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md hover:shadow-xl transition-shadow"
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-3 flex items-center justify-center">
                        <span className="text-white font-bold text-xl">
                          {skill.name.charAt(0)}
                        </span>
                      </div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {skill.name}
                      </h4>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {skill.experience}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
