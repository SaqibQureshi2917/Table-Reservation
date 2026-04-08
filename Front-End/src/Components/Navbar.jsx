import React, { useState } from "react";
import { Link } from "react-router-dom";
// 1. HashLink ko import karein smooth scrolling ke liye
import { NavHashLink as HashLink } from 'react-router-hash-link'; 
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";

const Navbar = () => {
  const [show, setShow] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <Link to="/">ZAIQA-E-TABLE</Link>
        </div>

        {/* Links Section */}
        <div className={show ? "nav-links active" : "nav-links"}>
          {/* Home ke liye normal Link theek hai */}
          <HashLink smooth to="/#heroSection" onClick={() => setShow(false)}>Home</HashLink>

          {/* 2. Ab yahan HashLink use karein aur sirf # ID dein */}
          <HashLink smooth to="/#tables-section" onClick={() => setShow(false)}>
            Tables
          </HashLink>

          <HashLink smooth to="/#about-section" onClick={() => setShow(false)}>
            About
          </HashLink>

          <Link to="/my-reservations" className="mobile-only-btn" onClick={() => setShow(false)}>
            My Reservations
          </Link>
        </div>

        {/* Desktop Button */}
        <div className="nav-right">
          <Link to="/my-reservations" className="desktop-btn">My Reservations</Link>
          <div className="hamburger" onClick={() => setShow(!show)}>
            {show ? <IoClose size={30} /> : <HiOutlineMenuAlt3 size={30} />}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;