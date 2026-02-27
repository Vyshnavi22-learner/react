import { Link } from 'react-router-dom';
import "./Navbar.css";
function Navbar() {
  return (
    <nav >
        <img src="https://t4.ftcdn.net/jpg/08/44/82/55/360_F_844825587_MEoU8odal1uKKTjNOoFa0A4yLyZzJ0gG.jpg" alt="logo"></img>
      <b >HealthCare +</b>
      <Link to="/home" >Home</Link>
      <Link to="/about" >About Us</Link>
      <Link to="/contact" >Contact</Link>
      <Link to="/login" >Login</Link>
      <Link to="/register" >Register</Link>
    </nav>
  );
}

export default Navbar;