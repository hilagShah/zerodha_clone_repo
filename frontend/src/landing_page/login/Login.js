// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { ToastContainer, toast } from "react-toastify";

// const Login = () => {
//   const navigate = useNavigate();
//   const [inputValue, setInputValue] = useState({
//     email: "",
//     password: "",
//   });

//   const { email, password } = inputValue;

//   const handleOnChange = (e) => {
//     const { name, value } = e.target;
//     setInputValue({
//       ...inputValue,
//       [name]: value,
//     });
//   };

//   const handleError = (err) =>
//     toast.error(err, { position: "bottom-left" });

//   const handleSuccess = (msg) =>
//     toast.success(msg, { position: "bottom-left" });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const { data } = await axios.post(
//         "http://localhost:3006/login",
//         { ...inputValue },
//         { withCredentials: true }
//       );

//       const { success, message } = data;
//       if (success) {
//         handleSuccess(message);
//         setTimeout(() => navigate("/dashboard"), 1000);
//       } else {
//         handleError(message);
//       }
//     } catch (error) {
//       console.log("ERROR IN LOGIN");
//     }

//     setInputValue({
//       email: "",
//       password: "",
//     });
//   };

//   return (
//     <div className="container d-flex justify-content-center align-items-center vh-100">
//       <div className="card shadow p-4" style={{ width: "400px" }}>
//         <h3 className="text-center mb-4">Login Account</h3>

//         <form onSubmit={handleSubmit}>
//           {/* Email */}
//           <div className="mb-3">
//             <label className="form-label">Email</label>
//             <input
//               type="email"
//               name="email"
//               className="form-control"
//               value={email}
//               placeholder="Enter your email"
//               onChange={handleOnChange}
//               required
//             />
//           </div>

//           {/* Password */}
//           <div className="mb-3">
//             <label className="form-label">Password</label>
//             <input
//               type="password"
//               name="password"
//               className="form-control"
//               value={password}
//               placeholder="Enter your password"
//               onChange={handleOnChange}
//               required
//             />
//           </div>

//           {/* Submit Button */}
//           <button type="submit" className="btn btn-primary w-100">
//             Submit
//           </button>

//           {/* Signup Link */}
//           <p className="text-center mt-3">
//             Don’t have an account?{" "}
//             <Link to="/signup" className="text-decoration-none">
//               Signup
//             </Link>
//           </p>
//         </form>
//       </div>

//       <ToastContainer />
//     </div>
//   );
// };

// export default Login;


import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
  });

  const { email, password } = inputValue;

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue({
      ...inputValue,
      [name]: value,
    });
  };

  const handleError = (msg) =>
    toast.error(msg, { position: "bottom-left" });

  const handleSuccess = (msg) =>
    toast.success(msg, { position: "bottom-left" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        "http://localhost:3006/login",   // ✅ backend port
        { email, password },
        { withCredentials: true }
      );

      const { success, message } = data;

      if (success) {
        handleSuccess(message);

        // ✅ redirect to dashboard
        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);
      } else {
        handleError(message);
      }
    } catch (error) {
      handleError("Login failed. Please try again.");
    }

    setInputValue({ email: "", password: "" });
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <h3 className="text-center mb-4">Login Account</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={email}
              placeholder="Enter your email"
              onChange={handleOnChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={password}
              placeholder="Enter your password"
              onChange={handleOnChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Submit
          </button>

          <p className="text-center mt-3">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-decoration-none">
              Signup
            </Link>
          </p>
        </form>
      </div>

      <ToastContainer />
    </div>
  );
};

export default Login;
