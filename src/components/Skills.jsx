function Skills() {

  const skills = [
    "Construction Planning",
    "Blueprint Interpretation",
    "Project Coordination",
    "Site Management",
    "Communication",
    "Leadership",
    "Problem Solving",
    "Teamwork"
  ];

  return (
    <section
      id="skills"
      className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24"
    >
      <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
        Skills
      </h2>

      <div className="flex flex-wrap gap-4 justify-center">

        {skills.map((skill) => (
          <span
            key={skill}
            className="px-5 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600"
          >
            {skill}
          </span>
        ))}

      </div>
    </section>
  );
}

export default Skills;