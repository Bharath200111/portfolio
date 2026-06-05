function Education() {
  return (
    <section
      id="education"
      className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24"
    >
      <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
        Education
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-slate-800/60 border border-slate-700 rounded-3xl p-6">
          <h3 className="text-xl font-bold text-cyan-400 mb-2">
            BE Civil Engineering
          </h3>
          <p>Sengunthar College of Engineering</p>
          <p>2024</p>
         
        </div>

        <div className="bg-slate-800/60 border border-slate-700 rounded-3xl p-6">
          <h3 className="text-xl font-bold text-cyan-400 mb-2">
            Diploma in Architecture
          </h3>
          <p>KSR Polytechnic College</p>
          <p>2020</p>
        
        </div>

        <div className="bg-slate-800/60 border border-slate-700 rounded-3xl p-6">
          <h3 className="text-xl font-bold text-cyan-400 mb-2">
            SSLC
          </h3>
          <p>SPM Matriculation School</p>
          <p>2017</p>
          
        </div>

      </div>
    </section>
  );
}

export default Education;