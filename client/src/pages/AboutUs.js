import React from "react";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-us-container">
      {/* Hero Section */}
      <section className="about-hero">
        <h1>Who We Are</h1>
        <p>
          Amazing Looks Outsourcing is a professional photo enhancement Company
          that transforms ordinary real estate images into stunning visuals.
          With a passion for perfection and creativity, we’ve helped 100+ global
          photographers deliver incredible results.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="mv-box">
          <h2>Our Mission</h2>
          <p>
            To elevate the real estate visual industry by providing artistic,
            high-quality, and emotionally engaging image editing services.
          </p>
        </div>
        <div className="mv-box">
          <h2>Our Vision</h2>
          <p>
            To become a global leader in real estate image post-production,
            trusted by professionals for our unique style and consistency.
          </p>
        </div>
      </section>
      {/* Our Values */}
      <section className="our-values">
        <h2>What Drives Us</h2>
        <div className="value-boxes">
          <div className="value-card">
            <h3>Creativity</h3>
            <p>Every image we touch tells a unique story.</p>
          </div>
          <div className="value-card">
            <h3>Precision</h3>
            <p>We never settle for anything less than perfect.</p>
          </div>
          <div className="value-card">
            <h3>Integrity</h3>
            <p>We value transparency and trust in all our projects.</p>
          </div>
        </div>
      </section>

      {/* Enquiry Form Section */}
<section className="enquiry-section">
  <h2 className="enquiry-heading">
    For Enquiries
    <span className="heading-underline"></span>
  </h2>
  <form
  className="enquiry-form"
  onSubmit={async (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = {
      name: form.Name.value.trim(),
      company: form.Company.value.trim(),
      email: form.Email.value.trim(),
      requirements: form.Requirements.value.trim(),
    };

    try {
      const response = await fetch("https://client-mail.onrender.com/api/submit-form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert("✅ Enquiry sent successfully!");
        form.reset();
      } else {
        alert("❌ Failed to send enquiry. Please try again later.");
      }
    } catch (error) {
      console.error("Error submitting enquiry:", error);
      alert("⚠️ Error sending enquiry. Please check your connection.");
    }
  }}
>
  <input
    type="text"
    name="Name"
    placeholder="Your Name"
    required
  />
  <input
    type="text"
    name="Company"
    placeholder="Company Name"
    required
  />
  <input
    type="email"
    name="Email"
    placeholder="Your Gmail"
    required
  />
  <textarea
    name="Requirements"
    rows="5"
    placeholder="Describe your requirements..."
    required
  ></textarea>

  <button type="submit">Submit Enquiry</button>
</form>


</section>

    </div>
  );
}

export default AboutUs;
