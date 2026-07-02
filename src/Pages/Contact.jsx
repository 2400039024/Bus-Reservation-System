function Contact() {
  return (
    <div className="contact-page">

      <div className="contact-header">
        <h1>📞 Contact SmartBus</h1>
        <p>We're here to help you 24/7</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Get In Touch</h2>

          <p>📍 Vijayawada, Andhra Pradesh</p>

          <p>📧 support@smartbus.com</p>

          <p>📱 +91 9876543210</p>

          <p>🕒 24/7 Customer Support</p>

        </div>

        <div className="contact-form">

          <h2>Send Message</h2>

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <textarea
            placeholder="Your Message"
            rows="5"
          ></textarea>

          <button>
            Send Message
          </button>

        </div>

      </div>

    </div>
  );
}

export default Contact;