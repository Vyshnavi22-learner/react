import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="new">
      <h1>Hospital Information</h1>
      <section>
        <h3>Our Doctors</h3><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcGtwzS_DUioZ5rFIEz-lZc4G8vQ4WmVsozg&s.jpg"></img>
        <p>Dr. Ram: Heart Specialist. 15 years experience. Available 10am to 4pm.</p>
        <p>Dr. Sita: Child Specialist. Expert in vaccinations. Available 11am to 5pm.</p>
        <p>Dr. Arjun: Neuro Surgeon. Specialist in brain surgeries.</p>
      </section>
      <section>
        <h3>Medical Products</h3><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb7moMyac33t-ONIJtx4gRWu_2zP-quCkm5g&s.jpg"></img>
        <p>Surgical Masks: N95 High quality masks available. Price: 50/-</p>
        <p>First Aid Kit: Includes bandages and emergency medicines. Price: 500/-</p>
        <p>BP Monitor: Digital machine to check blood pressure at home.</p>
      </section>
      <section>
        <h3>Our Services</h3>
        <p>ICU: 24 hours emergency care with oxygen support.</p>
        <p>Ambulance: 24/7 ambulance service available. Call: 108.</p>
        <p>Laboratory: All blood tests and sugar tests done here.</p>
      </section>
    </div>
  );
}

export default Home;