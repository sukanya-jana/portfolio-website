import profile from "./assets/profile.jpeg";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const skills = [
  {
    title: "C Programming",
    description:
      "Strong understanding of C fundamentals, loops, pointers, and memory management.",
  },
  {
    title: "Data Structures",
    description:
      "Comfortable with arrays, linked lists, stacks, queues, and core algorithm concepts.",
  },
  {
    title: "Problem Solving",
    description:
      "Enjoys breaking logical problems into clear, efficient, and maintainable solutions.",
  },
];

const projects = [
  {
    title: "Portfolio Website",
    description: "Personal portfolio built with React and Tailwind CSS.",
    tags: ["React", "Tailwind CSS", "Responsive UI"],
  },
  {
    title: "Student Management System",
    description:
      "C-based system for managing student records with file handling.",
    tags: ["C", "File Handling", "Records"],
  },
  {
    title: "Algorithm Visualizer",
    description: "Visual tool for understanding sorting algorithm behavior.",
    tags: ["Algorithms", "Sorting", "Visualization"],
  },
];

const education = [
  {
    title: "B.Tech in Computer Science",
    school: "Midnapore College (Autonomous)",
    years: "2023 - 2027",
  },
  {
    title: "Higher Secondary (12th)",
    school: "Amdabad High School",
    years: "2020 - 2022",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-white shadow-sm">
        <nav
          className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-5 sm:flex-row sm:justify-between"
          aria-label="Main navigation"
        >
          <a href="#home" className="text-xl font-bold text-blue-600">
            SJ
          </a>
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-medium text-slate-700 sm:text-base">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition hover:text-blue-600">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section id="home" className="py-16 sm:py-20">
          <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-6 md:flex-row md:justify-between">
            <div className="max-w-xl text-center md:text-left">
              <p className="mb-2 font-medium text-teal-600">Hello, I'm</p>

              <h1 className="mb-3 text-4xl font-bold text-blue-700 sm:text-5xl">
                Sukanya Jana
              </h1>

              <h2 className="mb-4 text-xl text-slate-700">
                Computer Science Student
              </h2>

              <p className="mb-7 text-slate-600">
                Passionate about programming and problem solving. Skilled in C,
                Data Structures, and Algorithms.
              </p>

              <div className="flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
                <a
                  href="#projects"
                  className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  View My Work
                </a>

                <a
                  href="#contact"
                  className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                >
                  Contact Me
                </a>
              </div>
            </div>

            <div className="rounded-full bg-gradient-to-br from-blue-600 via-teal-500 to-emerald-400 p-2 shadow-lg">
              <img
                src={profile}
                alt="Sukanya Jana"
                className="h-60 w-60 rounded-full object-cover sm:h-72 sm:w-72"
              />
            </div>
          </div>
        </section>

        <section id="skills" className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="mb-10 text-center text-3xl font-bold text-slate-800">
              My Skills
            </h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {skills.map((skill) => (
                <article
                  key={skill.title}
                  className="rounded-lg bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <h3 className="mb-3 text-xl font-semibold text-slate-900">
                    {skill.title}
                  </h3>
                  <p className="text-slate-600">{skill.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="bg-slate-100 py-16">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="mb-10 text-center text-3xl font-bold text-slate-800">
              My Projects
            </h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="flex h-full flex-col rounded-lg bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <h3 className="mb-3 text-xl font-semibold text-slate-900">
                    {project.title}
                  </h3>
                  <p className="mb-5 flex-1 text-slate-600">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="bg-white py-16">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="mb-10 text-center text-3xl font-bold text-slate-800">
              Education
            </h2>

            <div className="space-y-6">
              {education.map((item) => (
                <article
                  key={item.title}
                  className="rounded-lg bg-slate-50 p-6 shadow-sm"
                >
                  <h3 className="text-xl font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-slate-600">{item.school}</p>
                  <p className="text-slate-500">{item.years}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-slate-100 py-16">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="mb-6 text-3xl font-bold text-slate-800">
              Contact Me
            </h2>

            <p className="mb-6 text-slate-600">
              Feel free to reach out for collaboration or opportunities.
            </p>

            <div className="space-y-2">
              <p>
                <a
                  className="text-slate-700 transition hover:text-blue-700"
                  href="mailto:janasukanya002@gmail.com"
                >
                  janasukanya002@gmail.com
                </a>
              </p>
              <p>
                <a
                  className="text-slate-700 transition hover:text-blue-700"
                  href="tel:+917384819579"
                >
                  +91 7384819579
                </a>
              </p>
            </div>

            <div className="mt-6 flex justify-center gap-6">
              <a
                href="https://www.linkedin.com/in/sukanya-jana-a5a30a406/"
                className="font-medium text-blue-600 transition hover:text-blue-800"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a href="https://github.com/sukanya-jana" className="text-gray-700 hover:underline">GitHub</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-white py-4 text-center">
        <p className="text-slate-500">
          &copy; {new Date().getFullYear()} Sukanya Jana. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
