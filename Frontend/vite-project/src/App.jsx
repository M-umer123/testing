import { useFormik } from "formik";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import "./App.css";
import Register from "./Register";

function App() {
  // const [loading, setLoading] = useState(false);
  // const [success, setSuccess] = useState(false);
  // const [dark, setDark] = useState(false);

  // const navigate = useNavigate();

  // const formik = useFormik({
  //   initialValues: {
  //     username: "",
  //     email: "",
  //   },

  //   validate: (values) => {
  //     let errors = {};
  //     if (!values.username) errors.username = "Required";
  //     if (!values.email.includes("@")) errors.email = "Invalid email";
  //     return errors;
  //   },

  //   onSubmit: async (values, { resetForm }) => {
  //     setLoading(true);

  //     try {
  //       const res = await fetch("http://localhost:5000/api/register", {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify(values),
  //       });

  //       if (!res.ok) {
  //         alert("Error submitting form");
  //         setLoading(false);
  //         return;
  //       }

  //       setSuccess(true);

  //       confetti({
  //         particleCount: 120,
  //         spread: 80,
  //         origin: { y: 0.6 },
  //       });

  //       resetForm();

  //       setTimeout(() => {
  //         setSuccess(false);
  //         navigate("/home");
  //       }, 1500);

  //     } catch (err) {
  //       alert("Server error");
  //     }

  //     setLoading(false);
  //   },
  // });

  return (

    <>
      <Register/>
    </>
    // <div className={dark ? "container dark" : "container"}>

    //   {/* DARK MODE */}
    //   <button className="toggle" onClick={() => setDark(!dark)}>
    //     {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
    //   </button>

    //   {/* SUCCESS */}
    //   {success && <div className="success">✔ Success!</div>}

    //   {/* LOGIN CARD */}
    //   <form onSubmit={formik.handleSubmit} className="card animate">

    //     {/* 🔥 LOGO ADDED HERE */}
    //     <div style={{ textAlign: "center", marginBottom: "15px" }}>
    //       <img
    //         src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxIhOXSQwTXeBSP6DTSF7zEgD7MO8KlKs7Iw&s"
    //         alt="logo"
    //         style={{
    //           width: "140px",
    //           height: "80px",
    //           objectFit: "cover",
    //           borderRadius: "10px"
    //         }}
    //       />
    //     </div>

    //     <h2>REGISTER</h2>

    //     <input
    //       name="username"
    //       placeholder="Username"
    //       onChange={formik.handleChange}
    //       value={formik.values.username}
    //     />
    //     {formik.errors.username && (
    //       <p className="error">{formik.errors.username}</p>
    //     )}

    //     <input
    //       name="email"
    //       placeholder="Email"
    //       onChange={formik.handleChange}
    //       value={formik.values.email}
    //     />
    //     {formik.errors.email && (
    //       <p className="error">{formik.errors.email}</p>
    //     )}

    //     <button type="submit" disabled={loading}>
    //       {loading ? "Submitting..." : "Login"}
    //     </button>

    //   </form>
    // </div>
  );
}

export default App;