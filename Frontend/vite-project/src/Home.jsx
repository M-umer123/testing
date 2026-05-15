import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";


function Home() {
  const heroRef = useRef(null);
  const aboutRef = useRef(null);

  const [showHero, setShowHero] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  const [logout, setLogout] = useState(false);
  const navigate = useNavigate();

  const [users, setUsers] = useState(0);
  const [projects, setProjects] = useState(0);
  const [success, setSuccess] = useState(0);

  const [hoverBtn, setHoverBtn] = useState(null);

  /* CONTACT FORM */
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setContactData({
      ...contactData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!contactData.name) {
      newErrors.name = "Name is required";
    }

    if (!contactData.email) {
      newErrors.email = "Email is required";
    }

    if (!contactData.message) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Message Sent Successfully ✅");

      setContactData({
        name: "",
        email: "",
        message: "",
      });
    }
  };

  /* =========================
     SCROLL ANIMATION
  ========================= */

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === heroRef.current && entry.isIntersecting) {
            setShowHero(true);
          }

          if (entry.target === aboutRef.current && entry.isIntersecting) {
            setShowAbout(true);
          }
        });
      },
      {
        threshold: 0.3,
      }
    );

    if (heroRef.current) observer.observe(heroRef.current);

    if (aboutRef.current) observer.observe(aboutRef.current);

    return () => observer.disconnect();
  }, []);

  /* =========================
     COUNTER ANIMATION
  ========================= */

  useEffect(() => {
    if (showHero) {
      let userCount = 0;
      let projectCount = 0;
      let successCount = 0;

      const interval = setInterval(() => {
        if (userCount < 10) {
          userCount++;
          setUsers(userCount);
        }

        if (projectCount < 500) {
          projectCount += 10;
          setProjects(projectCount);
        }

        if (successCount < 99) {
          successCount++;
          setSuccess(successCount);
        }
      }, 30);

      return () => clearInterval(interval);
    }
  }, [showHero]);

  return (
    <div style={styles.page}>
      {/* NAVBAR */}

      <nav style={styles.navbar}>
        <div style={styles.navContainer}>
          <h2 style={styles.logo}>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxIhOXSQwTXeBSP6DTSF7zEgD7MO8KlKs7Iw&s"
              alt="logo"
              style={styles.logoImg}
            />
          </h2>

          <ul style={styles.navLinks}>
            <li
              style={styles.link}
              onClick={() =>
                document
                  .getElementById("home")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Home
            </li>

            <li
              style={styles.link}
              onClick={() =>
                document
                  .getElementById("about")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              About
            </li>

            <li
              style={styles.link}
              onClick={() =>
                document
                  .getElementById("services")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Services
            </li>

            <li
              style={styles.link}
              onClick={() =>
                document
                  .getElementById("contact")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Contact
            </li>
          </ul>

          <button
            style={{
              ...styles.navBtn,
              transform:
                hoverBtn === "nav" ? "scale(1.08)" : "scale(1)",
              backgroundColor:
                hoverBtn === "nav" ? "#2563eb" : "#19578d",
              transition: "0.3s",
            }}
            onMouseEnter={() => setHoverBtn("nav")}
            onMouseLeave={() => setHoverBtn(null)}
            onClick={() => {
              setLogout(true);

              setTimeout(() => {
                navigate("/");
              }, 600);
            }}
          >
            Logout
          </button>
        </div>
      </nav>

      {/* HERO */}

      <section style={styles.hero} ref={heroRef} id="home">
        <div
          style={{
            ...styles.heroLeft,
            opacity: showHero ? 1 : 0,
            transform: showHero
              ? "translateX(0)"
              : "translateX(-120px)",
            transition: "all 1.2s ease",
          }}
        >
          <span style={styles.badge}>🔥 Modern React Website</span>

          <h1
            style={{
              ...styles.title,
              ...styles.headingFont,
            }}
          >
            Build Professional <br /> Websites With React
          </h1>

          <p style={styles.subtitle}>
            Create beautiful, fast, and responsive web applications with modern
            UI design and smooth user experience.
          </p>

          <div style={styles.buttonGroup}>
            <button
              style={{
                ...styles.primaryBtn,
                transform:
                  hoverBtn === "start"
                    ? "scale(1.08)"
                    : "scale(1)",
                transition: "0.3s",
              }}
              onMouseEnter={() => setHoverBtn("start")}
              onMouseLeave={() => setHoverBtn(null)}
            >
              Get Started
            </button>

            <button
              style={{
                ...styles.secondaryBtn,
                backgroundColor:
                  hoverBtn === "learn"
                    ? "white"
                    : "transparent",
                color:
                  hoverBtn === "learn"
                    ? "#052c2e"
                    : "white",
                transform:
                  hoverBtn === "learn"
                    ? "scale(1.08)"
                    : "scale(1)",
                transition: "0.3s",
              }}
              onMouseEnter={() => setHoverBtn("learn")}
              onMouseLeave={() => setHoverBtn(null)}
            >
              Learn More
            </button>
          </div>

          <div style={styles.heroStats}>
            <div style={styles.statBox}>
              <h3 style={styles.statNumber}>{users}K+</h3>
              <p style={styles.statText}>Users</p>
            </div>

            <div style={styles.statBox}>
              <h3 style={styles.statNumber}>{projects}+</h3>
              <p style={styles.statText}>Projects</p>
            </div>

            <div style={styles.statBox}>
              <h3 style={styles.statNumber}>{success}%</h3>
              <p style={styles.statText}>Success</p>
            </div>
          </div>
        </div>

        <div
          style={{
            ...styles.heroRight,
            opacity: showHero ? 1 : 0,
            transform: showHero
              ? "translateX(0)"
              : "translateX(120px)",
            transition: "all 1.2s ease",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            alt="hero"
            style={styles.heroImg}
          />
        </div>
      </section>

      {/* FEATURES */}

      <section style={styles.features} id="services">
        <div style={styles.container}>
          <h2 style={{ ...styles.title, ...styles.headingFont }}>
            ✨ Our Features
          </h2>

          <div style={styles.cardContainer}>
            <div style={styles.card}>
              <div style={styles.icon}>⚡</div>

              <h3>Fast Performance</h3>

              <p>
                Optimized and smooth experience with modern architecture and
                blazing speed.
              </p>
            </div>

            <div style={styles.card}>
              <div style={styles.icon}>🔒</div>

              <h3>Secure System</h3>

              <p>
                Advanced authentication and secure data protection for users.
              </p>
            </div>

            <div style={styles.card}>
              <div style={styles.icon}>📱</div>

              <h3>Responsive Design</h3>

              <p>
                Fully responsive layout for mobile, tablet, and desktop devices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}

      <section style={styles.about} ref={aboutRef} id="about">
        <div style={styles.aboutContent}>
          <div
            style={{
              ...styles.aboutText,
              opacity: showAbout ? 1 : 0,
              transform: showAbout
                ? "translateX(0)"
                : "translateX(-120px)",
              transition: "all 1.2s ease",
            }}
          >
            <span style={styles.aboutTag}>ABOUT US</span>

            <h2 style={{ ...styles.title, ...styles.headingFont }}>
              We Create Smart Digital Experiences
            </h2>

            <p style={styles.aboutPara}>
              We build modern React applications with beautiful UI, clean code,
              scalable structure, and professional user experience.
            </p>

            <button
              style={{
                ...styles.aboutBtn,
                transform:
                  hoverBtn === "about"
                    ? "translateY(-4px)"
                    : "translateY(0)",
                backgroundColor:
                  hoverBtn === "about"
                    ? "#2563eb"
                    : "#19578d",
                transition: "0.3s",
              }}
              onMouseEnter={() => setHoverBtn("about")}
              onMouseLeave={() => setHoverBtn(null)}
            >
              Read More
            </button>
          </div>

          <div
            style={{
              ...styles.aboutImageBox,
              opacity: showAbout ? 1 : 0,
              transform: showAbout
                ? "translateX(0)"
                : "translateX(120px)",
              transition: "all 1.2s ease",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
              alt="about"
              style={styles.aboutImg}
            />
          </div>
        </div>
      </section>

      {/* CTA */}

      <section style={styles.cta}>
        <div style={styles.container}>
          <h1 style={{ ...styles.title, ...styles.headingFont }}>
            Build Professional <br /> Websites With React
          </h1>

          <p style={styles.ctaText}>
            Start your journey today with modern UI and professional React
            development.
          </p>

          <button
            style={{
              ...styles.ctaBtn,
              transform:
                hoverBtn === "cta"
                  ? "scale(1.1)"
                  : "scale(1)",
              transition: "0.3s",
            }}
            onMouseEnter={() => setHoverBtn("cta")}
            onMouseLeave={() => setHoverBtn(null)}
          >
            Start Now
          </button>
        </div>
      </section>

      {/* CONTACT */}

      <section style={styles.contact} id="contact">
        <div style={styles.contactContainer}>
          <div style={styles.contactLeft}>
            <span style={styles.contactTag}>CONTACT US</span>

            <h2 style={{ ...styles.title, ...styles.headingFont }}>
              Let's Build Something Amazing
            </h2>

            <p style={styles.contactText}>
              Have a project idea or want to work with us? Send us a message and
              we’ll contact you soon.
            </p>

            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="contact"
              style={styles.contactImg}
            />
          </div>

          <form style={styles.contactForm} onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Enter Your Name"
              value={contactData.name}
              onChange={handleChange}
              style={{
                ...styles.input,
                border:
                  errors.name
                    ? "2px solid red"
                    : "2px solid transparent",
              }}
            />

            {errors.name && (
              <span style={styles.errorText}>
                {errors.name}
              </span>
            )}

            <input
              type="email"
              name="email"
              placeholder="Enter Your Email"
              value={contactData.email}
              onChange={handleChange}
              style={{
                ...styles.input,
                border:
                  errors.email
                    ? "2px solid red"
                    : "2px solid transparent",
              }}
            />

            {errors.email && (
              <span style={styles.errorText}>
                {errors.email}
              </span>
            )}

            <textarea
              name="message"
              rows="6"
              placeholder="Write Your Message..."
              value={contactData.message}
              onChange={handleChange}
              style={{
                ...styles.textarea,
                border:
                  errors.message
                    ? "2px solid red"
                    : "2px solid transparent",
              }}
            />

            {errors.message && (
              <span style={styles.errorText}>
                {errors.message}
              </span>
            )}

            <button
              type="submit"
              style={{
                ...styles.contactBtn,
                transform:
                  hoverBtn === "contact"
                    ? "scale(1.06)"
                    : "scale(1)",
                transition: "0.3s",
              }}
              onMouseEnter={() => setHoverBtn("contact")}
              onMouseLeave={() => setHoverBtn(null)}
            >
              Send Message
            </button>
          </form>
        </div>
      </section>




      {/* FOOTER */}

<footer style={styles.footer}>
  <div style={styles.container}>

    <div style={styles.footerGrid}>

      {/* BRAND */}
      <div style={styles.footerCol}>
        <div style={styles.footerBrand}>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxIhOXSQwTXeBSP6DTSF7zEgD7MO8KlKs7Iw&s"
            alt="logo"
            style={styles.footerLogo}
          />
        </div>

        <p style={styles.footerText}>
          We build modern React websites with clean UI and smooth user experience.
        </p>
      </div>

     {/* LINKS */}
<div style={styles.footerCol}>
  <h3 style={styles.footerHeading}>Quick Links</h3>

  {/* HOME */}
  <p
    style={{
      ...styles.footerItem,
      color:
        hoverBtn === "fhome"
          ? "#60a5fa"
          : "#cbd5e1",

      transform:
        hoverBtn === "fhome"
          ? "translateX(6px)"
          : "translateX(0)",

      transition: "0.3s",
    }}
    onMouseEnter={() => setHoverBtn("fhome")}
    onMouseLeave={() => setHoverBtn(null)}
    onClick={() =>
      document
        .getElementById("home")
        .scrollIntoView({ behavior: "smooth" })
    }
  >
    Home
  </p>

  {/* ABOUT */}
  <p
    style={{
      ...styles.footerItem,
      color:
        hoverBtn === "fabout"
          ? "#60a5fa"
          : "#cbd5e1",

      transform:
        hoverBtn === "fabout"
          ? "translateX(6px)"
          : "translateX(0)",

      transition: "0.3s",
    }}
    onMouseEnter={() => setHoverBtn("fabout")}
    onMouseLeave={() => setHoverBtn(null)}
    onClick={() =>
      document
        .getElementById("about")
        .scrollIntoView({ behavior: "smooth" })
    }
  >
    About
  </p>

  {/* SERVICES */}
  <p
    style={{
      ...styles.footerItem,
      color:
        hoverBtn === "fservices"
          ? "#60a5fa"
          : "#cbd5e1",

      transform:
        hoverBtn === "fservices"
          ? "translateX(6px)"
          : "translateX(0)",

      transition: "0.3s",
    }}
    onMouseEnter={() => setHoverBtn("fservices")}
    onMouseLeave={() => setHoverBtn(null)}
    onClick={() =>
      document
        .getElementById("services")
        .scrollIntoView({ behavior: "smooth" })
    }
  >
    Services
  </p>

  {/* CONTACT */}
  <p
    style={{
      ...styles.footerItem,
      color:
        hoverBtn === "fcontact"
          ? "#60a5fa"
          : "#cbd5e1",

      transform:
        hoverBtn === "fcontact"
          ? "translateX(6px)"
          : "translateX(0)",

      transition: "0.3s",
    }}
    onMouseEnter={() => setHoverBtn("fcontact")}
    onMouseLeave={() => setHoverBtn(null)}
    onClick={() =>
      document
        .getElementById("contact")
        .scrollIntoView({ behavior: "smooth" })
    }
  >
    Contact
  </p>
</div>

      {/* SERVICES */}
      <div style={styles.footerCol}>
        <h3 style={styles.footerHeading}>Services</h3>
        <p style={styles.footerItem}>Web Design</p>
        <p style={styles.footerItem}>React Development</p>
        <p style={styles.footerItem}>UI/UX Design</p>
        <p style={styles.footerItem}>Frontend Apps</p>
      </div>

      {/* CONTACT */}
      <div style={styles.footerCol}>
        <h3 style={styles.footerHeading}>Contact</h3>
        <p style={styles.footerItem}>Email: rfx@gmail.com</p>
        <p style={styles.footerItem}>Phone: +92 300 1234567</p>
        <p style={styles.footerItem}>Location: Pakistan</p>
      </div>

    </div>

    <div style={styles.footerBottom}>
      © 2026 MyApp | All Rights Reserved
    </div>

  </div>
</footer>
    </div>
  );
}

const styles = {
  page: {
    margin: 0,
    padding: 0,
    fontFamily: "'Inter', sans-serif",
    backgroundColor: "#cdd8e7",
    color: "#222",
    overflowX: "hidden",
  },

  headingFont: {
    fontFamily: "'Sacred Bridge Demo', cursive",
  },

  title: {
    fontSize: "57px",
    lineHeight: "1.2",
    marginBottom: "20px",
    fontWeight: "normal",
  },

  container: {
    width: "100%",
    maxWidth: "1430px",
    margin: "0 auto",
    padding: "0 40px",
    boxSizing: "border-box",
  },

  navbar: {
    width: "100%",
    backgroundColor: "#111827",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },

  navContainer: {
    width: "100%",
    maxWidth: "1430px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    color: "white",
    boxSizing: "border-box",
  },

  logo: {
    display: "flex",
    alignItems: "center",
  },

  logoImg: {
    width: "90px",
    height: "65px",
    borderRadius: "20%",
    objectFit: "cover",
  },

  navLinks: {
    display: "flex",
    listStyle: "none",
    gap: "30px",
  },

  link: {
    cursor: "pointer",
    fontSize: "19px",
  },

  navBtn: {
    padding: "12px 24px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#19578d",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
  },

  hero: {
    width: "100%",
    minHeight: "90vh",
    background: "linear-gradient(to right, #19578d, #052c2e)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "80px 200px",
    color: "white",
    gap: "40px",
    boxSizing: "border-box",
  },

  heroLeft: {
    width: "50%",
  },

  heroRight: {
    width: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  badge: {
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: "10px 18px",
    borderRadius: "30px",
    fontSize: "14px",
    display: "inline-block",
    marginBottom: "25px",
  },

  subtitle: {
    fontSize: "20px",
    lineHeight: "1.8",
    marginBottom: "35px",
    color: "#dbeafe",
  },

  buttonGroup: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "40px",
  },

  primaryBtn: {
    padding: "15px 30px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "white",
    color: "#052c2e",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px",
  },

  secondaryBtn: {
    padding: "15px 30px",
    border: "2px solid white",
    borderRadius: "10px",
    backgroundColor: "transparent",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px",
  },

  heroStats: {
    display: "flex",
    gap: "25px",
    marginTop: "30px",
    flexWrap: "wrap",
  },

  statBox: {
    backgroundColor: "rgba(255,255,255,0.12)",
    padding: "20px 30px",
    borderRadius: "20px",
  },

  statNumber: {
    fontSize: "38px",
    fontWeight: "bold",
    margin: 0,
    color: "#fff",
  },

  statText: {
    marginTop: "10px",
    fontSize: "18px",
    color: "#ffffff",
  },

  heroImg: {
    width: "100%",
    maxWidth: "520px",
    height: "500px",
    objectFit: "cover",
    borderRadius: "25px",
  },

  features: {
    padding: "100px 40px",
    textAlign: "center",
  },

  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
  },

  card: {
    width: "320px",
    backgroundColor: "white",
    padding: "40px 30px",
    borderRadius: "20px",
  },

  icon: {
    fontSize: "45px",
    marginBottom: "20px",
  },

  about: {
    padding: "100px 40px",
    backgroundColor: "#111827",
    color: "white",
  },

  aboutContent: {
    width: "100%",
    maxWidth: "1430px",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "60px",
  },

  aboutText: {
    width: "50%",
  },

  aboutImageBox: {
    width: "50%",
  },

  aboutTag: {
    color: "#60a5fa",
    letterSpacing: "2px",
    fontWeight: "bold",
  },

  aboutPara: {
    lineHeight: "1.9",
    color: "#d1d5db",
    marginBottom: "30px",
    fontSize: "18px",
  },

  aboutBtn: {
    padding: "14px 28px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#19578d",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },

  aboutImg: {
    width: "100%",
    maxWidth: "500px",
    height: "400px",
    objectFit: "cover",
    borderRadius: "20px",
  },

  cta: {
    padding: "100px 20px",
    textAlign: "center",
    background: "linear-gradient(to right, #19578d, #052c2e)",
    color: "white",
  },

  ctaText: {
    fontSize: "20px",
    marginBottom: "35px",
  },

  ctaBtn: {
    padding: "16px 35px",
    border: "none",
    borderRadius: "12px",
    backgroundColor: "white",
    color: "#052c2e",
    fontWeight: "bold",
    cursor: "pointer",
  },

  /* CONTACT */

  contact: {
    padding: "110px 40px",
    background: "linear-gradient(to right, rgb(12 47 77), #052c2e)",
    color: "white",
  },

  contactContainer: {
    width: "100%",
    maxWidth: "1430px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "60px",
    flexWrap: "wrap",
  },

  contactLeft: {
    flex: 1,
    minWidth: "320px",
  },

  contactTag: {
    color: "#93c5fd",
    fontWeight: "bold",
    letterSpacing: "2px",
  },

  contactText: {
    fontSize: "18px",
    lineHeight: "1.8",
    color: "#dbeafe",
    marginBottom: "30px",
    maxWidth: "500px",
  },

  contactImg: {
    width: "100%",
    maxWidth: "500px",
    height: "320px",
    objectFit: "cover",
    borderRadius: "22px",
  },

  contactForm: {
    flex: 1,
    minWidth: "320px",
    backgroundColor: "rgba(255,255,255,0.08)",
    padding: "40px",
    borderRadius: "25px",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  input: {
    padding: "16px 18px",
    borderRadius: "12px",
    outline: "none",
    border: "2px solid transparent",
    fontSize: "16px",
    backgroundColor: "white",
  },

  textarea: {
    padding: "16px 18px",
    borderRadius: "12px",
    outline: "none",
    border: "2px solid transparent",
    fontSize: "16px",
    resize: "none",
    backgroundColor: "white",
  },

  contactBtn: {
    padding: "16px",
    border: "none",
    borderRadius: "12px",
    backgroundColor: "white",
    color: "#052c2e",
    fontWeight: "bold",
    fontSize: "17px",
    cursor: "pointer",
  },

  errorText: {
    color: "#fecaca",
    fontSize: "14px",
    marginTop: "-10px",
  },


  footer: {
  background: "#0b0f19",
  color: "white",
  padding: "70px 0 25px",
},

footerGrid: {
  display: "grid",
  gridTemplateColumns: "2fr 1fr 1fr 1fr",
  gap: "50px",
  paddingBottom: "40px",
},

footerCol: {
  display: "flex",
  flexDirection: "column",
  gap: "10px",
},

footerBrand: {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  marginBottom: "15px",
},

footerLogo: {
  width: "220px",
  height: "60px",
  borderRadius: "10px",
  objectFit: "cover",
},

footerText: {
  fontSize: "16px",
  lineHeight: "1.8",
  color: "#ffffff",
  maxWidth: "280px",
},

footerHeading: {
  fontSize: "18px",
  marginBottom: "12px",
  fontWeight: "600",
},

footerItem: {
  fontSize: "16px",
  marginBottom: "6px",
  color: "#cbd5e1",
  cursor: "pointer",
},

footerBottom: {
  textAlign: "center",
  paddingTop: "20px",
  borderTop: "1px solid rgba(255,255,255,0.1)",
  color: "#94a3b8",
  fontSize: "13px",
},
};

export default Home;