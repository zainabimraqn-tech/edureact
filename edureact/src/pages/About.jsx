import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <>
      <Navbar />

      <div className="bg-black text-white py-20 px-10 text-center">
        <h1 className="text-5xl font-bold">
          We Teach Code the Right Way
        </h1>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
          Learn React, Tailwind and modern frontend development with real projects.
        </p>
      </div>

      <div className="px-10 py-20">
        <h1 className="text-3xl font-bold mb-10">
          Meet the Team
        </h1>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="border rounded-xl p-6 text-center">
            <h2 className="font-bold text-xl">SQ</h2>
            <p>Lead Instructor</p>
          </div>

          <div className="border rounded-xl p-6 text-center">
            <h2 className="font-bold text-xl">AA</h2>
            <p>UI Designer</p>
          </div>

          <div className="border rounded-xl p-6 text-center">
            <h2 className="font-bold text-xl">SM</h2>
            <p>Mentor</p>
          </div>

          <div className="border rounded-xl p-6 text-center">
            <h2 className="font-bold text-xl">UH</h2>
            <p>React Developer</p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default About;