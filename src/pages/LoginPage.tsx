import { Link } from "react-router-dom";

function LoginPage() {
  return (
    <main className="container">
      <h1>Login</h1>
      <p>
        New to Cavecord? <Link to="/register">Create an account</Link>
      </p>
    </main>
  );
}

export default LoginPage;
