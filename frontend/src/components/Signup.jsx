import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/auth";
import { login } from "../../../backend/controllers/authController";

function Signup() {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate= useNavigate();

  const submitHandler = async(e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    try {
    const response = await API.post("/signup", {
      fullname: fullName,
      username,
      email,
      password,
    });

    alert(response.data.message);

    navigate("/login");

  } catch (error) {
    console.log(error)
    console.log(error.response);
    
    alert(
      error.response?.data?.message ||
      "Signup failed"
    );
  }


//     console.log({
//       fullName,
//       username,
//       email,
//       password,
//     });

//     navigate("/dashboard",{
//   state:{
//     username: fullName
//   }
// })

//     // Clear form
//     setFullName("");
//     setUsername("");
//     setEmail("");
//     setPassword("");
//     setConfirmPassword("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={submitHandler}
        className="w-96 p-8 bg-white shadow-lg rounded-xl"
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          Signup
        </h2>

        <div className="mb-4">
          <label className="block mb-1">Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="Enter Full Name"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="Enter Username"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="Enter Email"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="Enter Password"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block mb-1">Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="Confirm Password"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition"
        >
          Sign Up
        </button>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;