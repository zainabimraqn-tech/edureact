import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CourseCard from "../components/CourseCard";

function Home() {

  const courses = [
    {
      title: "HTML & CSS Basics",
      category: "Frontend",
      price: "Rs. 2500",
      emoji: "🌐"
    },
    {
      title: "JavaScript DOM",
      category: "JavaScript",
      price: "Rs. 3500",
      emoji: "⚡"
    },
    {
      title: "React + Tailwind",
      category: "React",
      price: "Rs. 5000",
      emoji: "⚛️"
    }
  ];

  return (
    <>
      <Navbar />

      <section className="bg-black text-white px-10 py-20 grid md:grid-cols-2 gap-10">
        <div>
          <h1 className="text-5xl font-bold leading-tight">
            Learn to Build Real Web Apps
          </h1>

          <p className="text-gray-400 mt-6">
            Master React and Tailwind with real projects.
          </p>

          <button className="bg-orange-500 px-6 py-3 rounded-lg mt-6">
            Explore Courses
          </button>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <div className="bg-gray-900 p-6 rounded-xl">
            <h2 className="text-3xl font-bold">120+</h2>
            <p>Students</p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl">
            <h2 className="text-3xl font-bold">6</h2>
            <p>Courses</p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl">
            <h2 className="text-3xl font-bold">98%</h2>
            <p>Success Rate</p>
          </div>

          <div className="bg-orange-500 p-6 rounded-xl">
            <h2 className="text-3xl font-bold">4.9★</h2>
            <p>Rating</p>
          </div>
        </div>
      </section>

      <section className="px-10 py-16">
        <h1 className="text-3xl font-bold mb-10">
          Featured Courses
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <CourseCard
              key={index}
              title={course.title}
              category={course.category}
              price={course.price}
              emoji={course.emoji}
            />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;