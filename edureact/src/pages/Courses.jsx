import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CourseCard from "../components/CourseCard";

function Courses() {

  const courses = [
    {
      title: "HTML & CSS",
      category: "Frontend",
      price: "Rs. 2500",
      emoji: "🌐"
    },
    {
      title: "JavaScript",
      category: "JavaScript",
      price: "Rs. 3500",
      emoji: "⚡"
    },
    {
      title: "ReactJS",
      category: "React",
      price: "Rs. 5000",
      emoji: "⚛️"
    }
  ];

  return (
    <>
      <Navbar />

      <div className="px-10 py-16">
        <h1 className="text-4xl font-bold mb-10">
          All Courses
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
      </div>

      <Footer />
    </>
  );
}

export default Courses;