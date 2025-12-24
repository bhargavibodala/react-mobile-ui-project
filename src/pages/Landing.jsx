import "../styles/landing.css";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <div className="dots">
        <span className="d1">6</span>
        <span className="d2">1</span>
        <span className="d3">2</span>
        <span className="d4">3</span>
        <span className="d5">4</span>
        <span className="d6">5</span>
      </div>

      <h1>Welcome to PopX</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <button className="btn-primary" onClick={() => navigate("/signup")}>
        Create Account
      </button>

      <button className="btn-secondary" onClick={() => navigate("/login")}>
        Already Registered? Login
      </button>
    </div>
  );
}
