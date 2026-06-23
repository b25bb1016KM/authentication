import { useState } from "react";
import { Link, useNavigate} from "react-router-dom";
import API from "../api/auth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submitHandler = async(e) => {
    e.preventDefault();

    try {
    const response = await API.post(
      "/login",
      {
        email,
        password,
      }
    );

    localStorage.setItem(
      "token",
      response.data.token
    );
    

    navigate("/dashboard");

  } catch (error) {
    console.log(error);
    console.log(error.response);
    alert(
      error.response?.data?.message ||
      "Login failed"
    );
  }
};
//     console.log({
//       email,
//       password,
//     });

//     navigate("/dashboard", {
//   state:{
//     username: email
//   }
// });

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={submitHandler}
        className="w-96 p-6 shadow-lg rounded-lg"
      >
        <h2 className="text-2xl font-bold text-center mb-6">
          Login
        </h2>

        <div className="mb-4">
          <label>Email</label>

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
          <label>Password</label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="Enter Password"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded"
        >
          Login
        </button>
        <p className="text-center mt-4 text-sm">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-600 hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
};


export default Login;