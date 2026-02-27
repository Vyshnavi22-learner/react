import { useNavigate } from 'react-router-dom';

function Contact() {
  

  return (
    <div className="page">
    <div >
      <h2>Contact</h2>
      <form >
        <p>Name: <br/> <input type="text" /></p>
        <p>Email: <br/> <input type="email"  /></p>
        <p>Password: <br/> <input type="password"  /></p>
        <p>Mobile Number: <br/> <input type="number" /></p>
        
        <button type="submit" >Submit Details</button>
      </form>
    </div></div>
  );
}

export default Contact;