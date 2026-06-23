// import { useLocation, useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";
// //import { useNavigate } from "react-router-dom";
// import API from "../api/auth";

// function Dashboard() {

//    const location = useLocation();
//   const navigate = useNavigate();
// const [user, setUser] = useState(null);
//   const username = location.state?.username || "User";


//   const logoutHandler = () => {

//     // later we will remove token/user data here

//     console.log("Logout clicked"); // testing

//     navigate("/");

//   };


//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">

//       <div className="bg-white p-8 rounded-xl shadow-lg text-center">

//         <h1 className="text-3xl font-bold mb-4">
//           Dashboard
//         </h1>


//         <p className="text-lg text-gray-600 mb-6">
//           Welcome, {username} 🎉
//         </p>


//         <button
//           onClick={logoutHandler}
//           className="bg-red-500 text-white px-4 py-2 rounded-lg"
//         >
//           Logout
//         </button>


//       </div>

//     </div>
//   );
// }

// export default Dashboard;
import { useEffect, useState } from "react";
import API from "../api/auth";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {

    const fetchProfile = async () => {

      try {

        const token =
          localStorage.getItem("token");

        const response =
          await API.get("/profile", {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          });

        setUser(response.data);

      } catch (error) {

        console.log(error);

        navigate("/login");

      }

    };

    fetchProfile();

  }, []);

  const logoutHandler = () => {

    localStorage.removeItem("token");

    navigate("/");

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-lg text-center">

        <h1 className="text-3xl font-bold mb-4">
          Dashboard
        </h1>

        <p className="text-lg text-gray-600 mb-6">
          Welcome, {user?.fullname || "Loading..."} 🎉
        </p>

        <button
          onClick={logoutHandler}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Dashboard;