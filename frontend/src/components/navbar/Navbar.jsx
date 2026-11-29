
import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiPackage,
  FiTruck,
  FiMapPin,
  FiBriefcase,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

import "./Navbar.scss";
import logo from "../../assets/logo2.png";

function Navbar() {
  const navLinks = [
    { name: "Home", path: "/", icon: <FiHome /> },
    { name: "Packages", path: "/packages", icon: <FiPackage /> },
    { name: "Cabs", path: "/cabs", icon: <FiTruck /> },
    { name: "Darshan", path: "/darshan", icon: <FiMapPin /> },
    { name: "Hotels", path: "/hotels", icon: <FiBriefcase /> },
  ];

  // WhatsApp Default Message
  const whatsappNumber = "918450811911";

  const whatsappMessage =
    "Hello GhumnaFirna! I want to know more about your travel packages and booking details.";

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <>
      <nav className="navbar">
        <div className="navbar__container">

          {/* Left: Logo */}
          <NavLink to="/" className="navbar__logo">
            <img src={logo} alt="GhumnaFirna Logo" />
          </NavLink>

          {/* Center: Desktop Navigation */}
          <div className="navbar__links">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  isActive ? "navbar__link active" : "navbar__link"
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Right: WhatsApp */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__whatsapp"
            aria-label="Contact on WhatsApp"
          >
            <FaWhatsapp />
            <span>WhatsApp</span>
          </a>

        </div>
      </nav>
    </>
  );
}

export default Navbar;
