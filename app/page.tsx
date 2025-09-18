"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaCar, FaTools, FaWhatsapp, FaBars, FaTimes } from "react-icons/fa";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* Navbar */}
      <header className="sticky top-0 bg-white shadow-md z-50">
        <nav className="container mx-auto flex justify-between items-center py-4 px-6">
          {/* Logo + Brand */}
          <div className="flex items-center gap-3">
            <img
              src="/logo.png" 
              alt="Mobile Mechanic Logo"
              className="h-10 w-10 object-contain"
            />
            <h1 className="text-xl font-bold text-blue-600">Mobile Mechanic</h1>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-6 text-gray-700 font-medium">
            <li>
              <a href="#services" className="hover:text-blue-600 transition">
                Services
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-blue-600 transition">
                Contact
              </a>
            </li>
          </ul>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl focus:outline-none"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </nav>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="md:hidden bg-white px-6 pb-4 space-y-4">
            <a href="#services" onClick={() => setIsOpen(false)} className="block hover:text-blue-600">
              Services
            </a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="block hover:text-blue-600">
              Contact
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <motion.section
        id="home"
        className="relative flex flex-col items-center justify-center flex-1 py-20 px-6 text-center text-white"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Background Image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/hero-bg.jpg')", // place your image in public
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            zIndex: 0,
          }}
        />

        {/* Transparent overlay */}
        <div className="absolute inset-0 bg-black/30 z-10"></div>

        {/* Content */}
        <div className="relative z-20 max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Fast & Reliable Mobile Mechanic
          </h2>
          <p className="text-lg mb-6">
            We come to you – professional car repairs and servicing at your location.
          </p>
          <a
            href="tel:+27 70 399 7597"
            className="inline-flex items-center gap-2 bg-yellow-500 text-black font-semibold px-6 py-3 rounded-lg shadow hover:bg-yellow-400 transition"
          >
            <FaPhoneAlt /> Call Now
          </a>
        </div>
      </motion.section>

      {/* Services Section */}
      <section id="services" className="py-16 px-6 bg-gray-100">
        <div className="container mx-auto text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-10">My Services</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div className="bg-white shadow-md rounded-lg p-6" whileHover={{ scale: 1.05 }}>
              <FaCar className="text-blue-600 text-4xl mb-4 mx-auto" />
              <h4 className="text-xl font-semibold mb-2">Breakdowns & Towing</h4>
              <p>On-site breakdown assistance and towing services.</p>
            </motion.div>
            <motion.div className="bg-white shadow-md rounded-lg p-6" whileHover={{ scale: 1.05 }}>
              <FaTools className="text-blue-600 text-4xl mb-4 mx-auto" />
              <h4 className="text-xl font-semibold mb-2">General Repairs</h4>
              <p>Engine diagnostics, battery replacement, and more.</p>
            </motion.div>
            <motion.div className="bg-white shadow-md rounded-lg p-6" whileHover={{ scale: 1.05 }}>
              <FaCar className="text-blue-600 text-4xl mb-4 mx-auto" />
              <h4 className="text-xl font-semibold mb-2">Car Service</h4>
              <p>Full car servicing to keep your vehicle in top condition.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6 bg-gray-100 text-center">
        <h3 className="text-3xl font-bold mb-6">Get in Touch</h3>
        <p className="mb-4 text-gray-700">Need a quote or emergency service? Contact us directly:</p>
        <div className="flex flex-col md:flex-row justify-center gap-6 mb-6">
          <a
            href="tel:+27 70 399 7597"
            className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            <FaPhoneAlt /> Call Now
          </a>
          <a
            href="https://wa.me/+27 70 399 7597"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
          >
            <FaWhatsapp /> WhatsApp Us
          </a>
        </div>

        {/* Visible Phone Number */}
        <p className="text-gray-700 mb-2 font-semibold">
          Phone: <a href="tel:+27 70 399 7597" className="text-blue-600 hover:underline">+27 70 399 7597</a>
        </p>

        {/* Location */}
        <p className="text-gray-600">
          <FaCar className="inline-block mr-2 text-blue-600" />
          Location: Cape Town, South Africa
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white py-6 mt-10 text-center">
        <div className="container mx-auto">
          <p className="mb-2">&copy; {new Date().getFullYear()} CNC Mechanic. All Rights Reserved.</p>
          <p>Contact: +27 70 399 7597 | mechanic@email.com</p>
        </div>
      </footer>
    </div>
  );
}


