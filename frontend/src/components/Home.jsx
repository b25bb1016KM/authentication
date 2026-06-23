import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-2xl text-center w-[500px]">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Authentication App
        </h1>

        <p className="text-gray-600 mb-8">
          Secure Login & Signup System using React, Express and PostgreSQL
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/login"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;