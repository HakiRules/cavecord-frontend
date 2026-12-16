import { Link } from "react-router-dom";

function RegisterPage() {
  return (
    <main className="container">
      <h1>Register</h1>
      <p>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </main>
  );
}

export default RegisterPage;
