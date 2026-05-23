import Navbar from "@/components/navbar";
import { FaGithub, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Home() {
  return (
    <main className="relative text-blue-800 min-h-screen overflow-x-hidden scroll-smooth">


      <div className="fixed inset-0 -z-10">
        <img
          src="/asset/bg.jpg"
          alt="background"
          className="w-full h-full object-cover opacity-50"
        />
      </div>

      <Navbar />

      <section className="min-h-screen flex items-center justify-center px-8 pt-24">

        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">

          <div className="flex justify-center">
            <img
              src="/asset/profil.png"
              alt="Profile"
              className="w-72 h-72 object-cover rounded-full  shadow-2xl"
            />
          </div>

          <div>
            <p className="text-gray-800 text-lg mb-2">
              Hello Everyone 👋
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              I’m Zhehan Safi Wirasena!
            </h1>

            <h2 className="text-2xl text-gray-600 mt-4">
              Student & Creative Enthusiast
            </h2>

            <p className="text-blue-800 mt-6 max-w-xl leading-relaxed">
              Saya siswa SMK Telkom Malang yang tertarik
              pada web development, editing video,
              fotografi, dan desain kreatif.
            </p>

            <div className="flex gap-4 mt-8">
              <button className="bg-blue-800 text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
                Contact Me
              </button>

              <button className="border border-gray-300 text-blue-800 px-6 py-3 rounded-full hover:bg-gray-600 hover:text-white hover:scale-105 transition">
                About Me
              </button>
            </div>
          </div>

        </div>

      </section>

      <section
        id="about"
        className="max-w-5xl mx-auto px-8 pb-32 "
      >

        <div className="bg-white/55 border border-white/10 rounded-3xl p-10 backdrop-blur-md shadow-md transition hover:scale-110">

          <h2 className=" text-blue-800 text-4xl font-bold mb-6 text-center">
            About Me
          </h2>

          <p className="text-gray-700 leading-relaxed text-lg text-center">
            Saya adalah siswa SMK Telkom Malang yang memiliki
            minat di bidang teknologi kreatif seperti web development,
            editing video, fotografi, dan desain visual.
            Saya suka mempelajari hal baru dan membuat
            project yang kreatif serta modern.
          </p>

        </div>

      </section>

      <section
        id="skills"
        className="max-w-6xl mx-auto px-8 pb-32"
      >
        <h2 className="text-4xl font-bold text-center mb-16">
          My Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className=" shadow-yellow-600 shadow-md  bg-yellow-500 rounded-3xl p-8 hover:-translate-y-2 transition duration-300">
            <h3 className="text-white text-2xl font-semibold mb-4">
              Front-End
            </h3>

            <p className="text-gray-800">
              HTML, CSS, Tailwind CSS, React, Next.js
            </p>
          </div>

          <div className=" shadow-red-700 shadow-md bg-red-600 rounded-3xl p-8 hover:-translate-y-2 transition duration-300">
            <h3 className="text-white text-2xl font-semibold mb-4">
              Creative Editing
            </h3>

            <p className="text-gray-800">
              Video editing, Cinematic Editing,
              Visual storytelling.
            </p>
          </div>

          <div className=" shadow-blue-700 shadow-md bg-blue-500 rounded-3xl p-8 hover:-translate-y-2 transition duration-300">
            <h3 className="text-white text-2xl font-semibold mb-4">
              Photography
            </h3>

            <p className="text-gray-800">
              Menyukai fotografi aesthetic,
              Street photography, dan Concept Photography.
            </p>
          </div>

        </div>
      </section>


      <footer className="border-t border-white/10 py-8 text-center text-gray-500">

        <div className="flex justify-center gap-6 mb-4 text-2xl">

          <a
            href="https://github.com/ZhehanWira"
            target="_blank"
            className="hover:text-black transition hover:scale-110"
          >
            <FaGithub />
          </a>

          <a
            href="https://instagram.com/wirwiraa_"
            target="_blank"
            className="hover:text-pink-400 transition hover:scale-110"
          >
            <FaInstagram />
          </a>

          <a
            href="mailto:zhehan_wirasena_33rpl@student.smktelkom-mlg.sch.id"
            className="hover:text-blue-400 transition hover:scale-110"
          >
            <MdEmail />
          </a>

        </div>

        <p>
          © 2026 Wira.
        </p>

      </footer>

    </main>
  );
}