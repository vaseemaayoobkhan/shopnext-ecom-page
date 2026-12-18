
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    alert("Thank you for contacting Shop Next!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <p className="about-label">GET IN TOUCH</p>
          <h1>We'd Love to Hear From You.</h1>
          <p>
            Have a question or need assistance? Send us a message.
            We're happy to help.
          </p>
        </div>
      </section>

      <section className="container contact-content">
        <div className="row g-5">
          <div className="col-lg-5">
            <p className="about-label">CONTACT INFORMATION</p>
            <h2>Let's Talk</h2>
            <p className="contact-intro">
              Reach out to us for questions about products, orders,
              or your shopping experience.
            </p>

            <div className="contact-info-item">
              <i className="bi bi-envelope"></i>
              <div>
                <h3>Email</h3>
                <p>support@shopnext.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <i className="bi bi-telephone"></i>
              <div>
                <h3>Phone</h3>
                <p>+1 234 567 890</p>
              </div>
            </div>

            <div className="contact-info-item">
              <i className="bi bi-clock"></i>
              <div>
                <h3>Working Hours</h3>
                <p>Monday – Friday, 9 AM – 6 PM</p>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2>Send Us a Message</h2>

              <div className="mb-3">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  className="form-control"
                  placeholder="Enter subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-control"
                  rows="5"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-submit-btn">
                Send Message <i className="bi bi-arrow-right"></i>
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
