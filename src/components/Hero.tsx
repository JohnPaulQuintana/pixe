import { Link } from "react-router-dom";
import HeroImage from "../assets/hero.jpg"; // Ensure you have an appropriate image in your assets
const Hero = () => {
  return (
    <section className="bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Content */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight mb-6">
            Smart Brain Tutoring and <span className="text-blue-500">Learning Center</span>
          </h1>
          <p className="text-gray-600 text-lg mb-8">
            Providing personalized tutoring services to help every student achieve academic success.
          </p>
          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <Link
              to="/find-tutors"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Why Choose Us
            </Link>
            <Link
              to="/learn-more"
              className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition"
            >
              How We Work?
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1">
          <img
            src={HeroImage}
            alt="Students learning online"
            className="w-full h-auto rounded-xl shadow-md object-cover"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;
