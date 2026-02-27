import { useNavigate } from 'react-router-dom';
import "./Landing.css";

function Landing() {
  const navigate =useNavigate();

  return (
    <div className="page">
      <div className="text">
        <h1>Welcome to City HealthCare</h1>
        <p>Your Health is our First Priority. Modern Facilities, Expert Doctors.</p>
        <br />
        <button className="enter" onClick={() => navigate('/home')}>
          Enter Into Hospital Website →
        </button>
      </div>
    </div>
  );
}

export default Landing;
