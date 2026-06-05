function Projects() {

  const projects = [
    {
      title: "Interior Kitchen Design",
      desc: "Designed a functional and aesthetically pleasing kitchen layout with focus on space utilization, workflow optimization and storage planning."
    },
    {
      title: "Oil Palm Shell Aggregate Concrete",
      desc: "Studied the effect of mix ratio and curing water on the strength and performance of oil palm shell aggregate concrete."
    }
  ];

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24"
    >
      <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {projects.map((project, index) => (

          <div
            key={index}
            className="bg-slate-800/60 border border-slate-700 rounded-3xl p-8"
          >
            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              {project.title}
            </h3>

            <p className="text-slate-300">
              {project.desc}
            </p>
          </div>

        ))}

      </div>
    </section>
  );
}

export default Projects;