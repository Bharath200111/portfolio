import resume from "../assets/resume.pdf";
import profile from "../assets/bharath.jpg";
function Hero() {
  return (
    <section
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-24"
    >
        <img
  src={profile}
  alt="Bharath"
  className="w-56 h-56 md:w-72 md:h-72 object-cover rounded-full border-4 border-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.4)] mb-8"
/>
      <h1 className="text-5xl md:text-7xl font-extrabold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        BHARATH SV
      </h1>

      <p className="text-xl md:text-2xl text-cyan-400 font-semibold mb-4">
        Civil Engineer • Planning Enthusiast • Diploma in Architecture
      </p>

      <p className="max-w-3xl text-slate-300 text-lg">
        Building strong foundations through planning, design,
        and engineering excellence.
      </p>

      <div className="flex flex-wrap gap-4 mt-8 justify-center">

        <a
          href="#projects"
          className="bg-cyan-500 text-black px-6 py-3 rounded-lg font-semibold hover:scale-105 transition"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="border border-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-500 hover:text-black transition"
        >
          Contact Me
        </a>
        <a
  href={resume}
  target="_blank"
  rel="noopener noreferrer"
  className="bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 rounded-lg font-semibold text-white hover:scale-105 transition"
>
  Download Resume
</a>

      </div>

      <div className="mt-6">

        <a
          href="https://www.linkedin.com/in/bharath-s-v-be-civil-engineering-50990b247?utm_source=share_via&utm_content=profile&utm_medium=member_android#"
          className="border border-cyan-400 px-5 py-3 rounded-lg hover:bg-cyan-500 hover:text-black transition"
        >
          LinkedIn
        </a>
        

      </div>

    </section>
  );
}

export default Hero;