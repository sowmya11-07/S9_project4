import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../components/contact.css";
import profile from "../assets/profile.jpg";

function Contact() {
  const location = useLocation();

  return (
    <>
      {/* Header */}
      <div className="head">
        <nav className="nav">
          <Link to="/">Main</Link>
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <h1>This is Contact Page</h1>
      </div>

      {/* Contact Section */}
      <div className="contact-container">
        <div className="contact-card">

          {/* Left: Photo */}
          <div className="photo-section">
            <img src={profile} alt="Profile" />
          </div>

          {/* Right: Info */}
          <div className="info-section">
           
            <p><span>ID Number:</span> 2500040213</p>
            <p><span>Name:</span> Donepudi Sowmya</p>
            <p><span>Phone:</span> 60068XXXXX</p>
            <p><span>Email:</span> Sowmya12XXXX@gmail.com</p>
            <p><span>Address:</span> Vijayawada, Andhra Pradesh</p>
            <p><span>Department:</span> ECE</p>
            <p><span>College:</span> KL UNIVERSITY</p>
          </div>
          <p>I belong to ---ECE{location.state?.course}</p>
        </div>
      </div>

      {/* Message Box */}
      <div className="contact-container">
        <div className="message-card">
          <h2>Send a Message</h2>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button>Send Message</button>
        </div>
      </div>
    </>
  );
}

export default Contact;
