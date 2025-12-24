import "../styles/auth.css";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  return (
    <div className="auth">
      <h1>Create your PopX account</h1>

      <label>Full Name*</label>
      <input />

      <label>Phone number*</label>
      <input />

      <label>Email address*</label>
      <input />

      <label>Password*</label>
      <input type="password" />

      <label>Company name</label>
      <input />

      <p className="agency">Are you an Agency?*</p>
      <div className="radio">
        <input type="radio" checked readOnly /> Yes
        <input type="radio" /> No
      </div>

      <button className="btn-primary" onClick={() => navigate("/profile")}>
        Create Account
      </button>
    </div>
  );
}

