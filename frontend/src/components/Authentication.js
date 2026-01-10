import { Link } from "react-router-dom";
import "./Authentication.css";

function Authentication() {
  return (
    <div>
      <div className="header">MAXX</div>

      <div className="nav-box">
        <Link to="/">Home</Link>
        <Link to="/signup">Sign Up</Link>
        <Link to="/login">Login</Link>
        <a href="#contact">Contact</a>
      </div>

      <h2>Welcome to MAXX authentication!</h2>

      <div className="about-us">
        <h2>ABOUT US</h2>
        <p>Our authentication page ensures secure access to your account.</p>
      </div>

      <div className="container">
        <p>
          A modern authentication demo with stylish design.<br />
          Please sign up or log in to continue.
        </p>
        <div className="button-group">
          <Link className="button" to="/signup">Sign Up</Link>
          <Link className="button" to="/login">Login</Link>
        </div>
        <p className="note">Access is secured – demo, do not use real credentials.</p>
      </div>

      <h2>For any queries, reach out to us!</h2>

      <div className="form-section" id="contact">
        <label htmlFor="name">Name</label>
        <input type="text" id="name" placeholder="Enter your name" />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" placeholder="Enter your email" />

        <label htmlFor="message">Message</label>
        <textarea id="message" placeholder="Enter your message"></textarea>

        <input type="submit" value="Submit" />
      </div>

      <img
        src="mm.jpg"
        alt="MAX Logo"
        className="max-logo"
      />
      <h2>Thank you for visiting our website!</h2>
    </div>
  );
}

export default Authentication;
