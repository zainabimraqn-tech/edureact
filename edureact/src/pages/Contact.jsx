import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="px-10 py-20">
        <h1 className="text-5xl font-bold mb-10">
          Contact Us
        </h1>

        <form className="max-w-2xl space-y-5">
          <input
            type="text"
            placeholder="First Name"
            className="w-full border p-4 rounded-lg"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border p-4 rounded-lg"
          />

          <textarea
            placeholder="Message"
            className="w-full border p-4 rounded-lg h-40"
          ></textarea>

          <button className="bg-orange-500 text-white px-6 py-3 rounded-lg">
            Send Message
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}

export default Contact;