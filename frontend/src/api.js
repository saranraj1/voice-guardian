const API_URL = "http://localhost:5000/api/auth";

// ==========================
// Signup API
// ==========================
export async function signupUser(email, password) {
  try {
    const res = await fetch(`${API_URL}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: "❌ Server error: " + err.message };
  }
}

// ==========================
// Login API
// ==========================
export async function loginUser(email, password) {
  try {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    return await res.json();
  } catch (err) {
    return { success: false, message: "❌ Server error: " + err.message };
  }
}
