import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      
      <div className="max-w-7xl mx-auto px-5 py-12 grid md:grid-cols-4 gap-8">

        {/* Logo / About */}
        <div>
          <h2 className="text-2xl font-bold mb-4">MyWebsite</h2>
          <p className="text-gray-400">
            We create modern and responsive websites using latest
            technologies like React.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Services</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Services</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Web Development</li>
            <li>UI/UX Design</li>
            <li>React Apps</li>
            <li>Responsive Design</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>

          <div className="flex gap-4 text-2xl">
            <FaFacebook className="hover:text-blue-500 cursor-pointer"/>
            <FaInstagram className="hover:text-pink-500 cursor-pointer"/>
            <FaTwitter className="hover:text-sky-400 cursor-pointer"/>
            <FaLinkedin className="hover:text-blue-400 cursor-pointer"/>
          </div>
        </div>

      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 text-center py-4 text-gray-400">
        © 2026 MyWebsite. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;