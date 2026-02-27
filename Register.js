import { useNavigate } from 'react-router-dom';
import "./Register.css";
function Registration() {
  const navigate=useNavigate();

  const handleRegister=(event) => {
    event.preventDefault();
    const name=document.getElementById('name').value;
    const email=document.getElementById('email').value;
    const pass=document.getElementById('pass').value;
    const mobile=document.getElementById('mobile').value;

    if (name===""||email===""||pass===""||mobile==="") {
      alert("Please fill all details to Register!");
    } else {
      alert("Registration Successful! Ippudu Login cheyandi.");
      navigate('/login'); 
    }
  };

  return (
    <div className="page">
    <div style={{ padding: '20px' }}>
      <h2>Create New Account</h2>
      <form onSubmit={handleRegister}>
        <p>Full Name:<input type="text" id="name" /></p>
        <p>Email:<input type="email" id="email" /></p>
        <p>Password: <input type="password" id="pass" /></p>
        <p>Mobile:  <input type="number" id="mobile" /></p>
        <button type="submit">Register</button>
      </form>
    </div></div>
  );
}
export default Registration;