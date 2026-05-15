// Login.jsx
import { useFormik } from "formik";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validate: values => {
      let errors = {};
      if (!values.email.includes("@")) errors.email = "Invalid email";
      if (!values.password) errors.password = "Required";
      return errors;
    },
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:5000/api/login", {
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
        alert(`Welcome ${data.username}`);
        navigate("/home");
      } catch (err) {
        alert("Server error");
      }
      setLoading(false);
    },
  });

  return (
    <div className="container">
      <form onSubmit={formik.handleSubmit} className="card">
        <h2>Login</h2>
        <input name="email" placeholder="Email" onChange={formik.handleChange} value={formik.values.email} />
        {formik.errors.email && <p className="error">{formik.errors.email}</p>}
        <input type="password" name="password" placeholder="Password" onChange={formik.handleChange} value={formik.values.password} />
        {formik.errors.password && <p className="error">{formik.errors.password}</p>}
        <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
      </form>
    </div>
  );
}