import "./Login.css";
import { loginUser } from "../api";

function Login() {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
      alert("❌ Both fields are required.");
      return;
    }

    const data = await loginUser(email, password);

    if (data.success) {
      alert("✅ Login successful!");
      // Save token in localStorage for later use
      localStorage.setItem("token", data.token);
      console.log("User:", data.user);
    } else {
      alert("❌ " + data.message);
    }
  };

  return (
    <div className="login-body">
      <div className="container">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" required />

          <label htmlFor="password">Password:</label>
          <input type="password" id="password" required />

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
