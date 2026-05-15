// Register.jsx
import { useFormik } from "formik";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { username: "", email: "", password: "" },
    validate: values => {
      let errors = {};
      if (!values.username) errors.username = "Required";
      if (!values.email.includes("@")) errors.email = "Invalid email";
      if (!values.password) errors.password = "Required";
      return errors;
    },
    onSubmit: async (values, { resetForm }) => {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:5000/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });

        const data = await res.json();
        if (!res.ok) {
          alert(data.msg);
          setLoading(false);
          return;
        }

        setSuccess(true);
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
        resetForm();
        setTimeout(() => {
          setSuccess(false);
          navigate("/login");
        }, 1500);
      } catch (err) {
        alert("Server error");
      }
      setLoading(false);
    },
  });

  return (
    <div className="container">
      {success && <div className="success">✔ Success!</div>}
      <form onSubmit={formik.handleSubmit} className="card">
        <h2>Register</h2>
        <input name="username" placeholder="Username" onChange={formik.handleChange} value={formik.values.username} />
        {formik.errors.username && <p className="error">{formik.errors.username}</p>}
        <input name="email" placeholder="Email" onChange={formik.handleChange} value={formik.values.email} />
        {formik.errors.email && <p className="error">{formik.errors.email}</p>}
        <input type="password" name="password" placeholder="Password" onChange={formik.handleChange} value={formik.values.password} />
        {formik.errors.password && <p className="error">{formik.errors.password}</p>}
        <button type="submit" disabled={loading}>{loading ? "Submitting..." : "Register"}</button>
      </form>
    </div>
  );
}