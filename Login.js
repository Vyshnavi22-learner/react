import { useNavigate } from 'react-router-dom';
import "./Login.css";

function Login() {
  const navigate=useNavigate();

  const handleLogin=(event) => {
    event.preventDefault();
    const emailValue=document.getElementById('email').value;
    const passValue=document.getElementById('password').value;
    if (emailValue===""||passValue==="") {
      alert("Details fill cheyaledu! Mundu Register chesukondi.");
      navigate('/register'); 
    } else {
      alert("Login Successful!");
      navigate('/'); 
    }
  };

  return (
    <div className="page">
      <h2>Login Page</h2>
      <form onSubmit={handleLogin}>
        <p>Email: <br/> 
          <input type="email"  />
        </p>
        
        <p>Password: <br/> 
          <input type="password"  />
        </p>
        
        <button type="submit">Login</button>
      </form>

      <hr />
      <p>Account ledha? 
        <button onClick={() => navigate('/register')}>Register Here</button>
      </p>
    </div>
  );
}

export default Login;