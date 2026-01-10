import "./Signup.css";
import { signupUser } from "../api.js";

function Signup() {
  const handleSubmit = async (e) => {
    e.preventDefault();
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    let valid = true;
    if (!email) {
      document.getElementById("emailError").textContent = "Email is required.";
      valid = false;
    }
    if (!password) {
      document.getElementById("passwordError").textContent = "Password is required.";
      valid = false;
    }

    if (valid) {
      const data = await signupUser(email, password);
      if (data.success) {
        alert("✅ Signed up successfully! Check Compass DB.");
      } else {
        alert("❌ " + data.message);
      }
    }
  };

  return (
    <div className="signup-body">
      <div className="container">
        <h2>Create Account</h2>
        <form id="signupForm" onSubmit={handleSubmit}>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" required />
          <span id="emailError" className="error"></span>

          <label htmlFor="password">Password:</label>
          <input type="password" id="password" required />
          <span id="passwordError" className="error"></span>

          <button type="submit">Sign Up</button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
