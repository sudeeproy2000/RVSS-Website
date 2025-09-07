import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      className="text-black px-10 py-12 bg-gradient-to-r from-gray-50 via-blue-50 to-gray-50"
      // style={{
      //   backgroundImage:
      //     "linear-gradient( 174.2deg,  rgba(255,244,228,1) 7.1%, rgba(240,246,238,1) 67.4% )",
      // }}
      //radial-gradient(circle farthest-corner at 10% 20%, rgba(90,92,106,1) 0%, rgba(32,45,58,1) 81.3%)
    >
      {/* Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
        {/* Company Info */}
        <aside>
          <img
            src="https://www.rvssgroup.com/assets/website/images/rvssGroup.png"
            alt="RVSS Group Logo"
            className="h-10 w-auto md:h-12 mb-3"
          />
          <p className="text-sm leading-6">
            RV SYSTEMS AND SOFTWARE PVT LTD <br />
            GSTIN : 19AALCR0457Q1ZL <br />
            CIN : U72900WB2021PTC245650
          </p>
        </aside>

        {/* Services */}
        <nav>
          <h6 className="font-semibold mb-2">Services</h6>
          <ul className="space-y-1 text-sm">
            <Link to="/support">
              <li>Support</li>
            </Link>
            <Link to="/partnerwithus">
              <li>Partner with us</li>
            </Link>
            <Link to="/directorsmessage">
              <li>Directors Message</li>
            </Link>
          </ul>
        </nav>

        {/* Company */}
        <nav>
          <h6 className="font-semibold mb-2">Company</h6>
          <ul className="space-y-1 text-sm">
            <Link to="/about">
              <li>About us</li>
            </Link>
            <Link to="contact">
              <li>Contact</li>
            </Link>
            <Link to="/ewastesolution">
              <li>E-Waste Solutions</li>
            </Link>
            <Link to="/career">
              <li>Career</li>
            </Link>
            <Link to="/lifeatrvss">
              <li>Life at RVSS</li>
            </Link>
          </ul>
        </nav>

        {/* Legal */}
        <nav>
          <h6 className="font-semibold mb-2">Legal</h6>
          <ul className="space-y-1 text-sm">
            <Link to="/privacypolicy">
              <li>Privacy Policy</li>
            </Link>
            <Link to="/termsandconditions">
              <li>Terms & Conditions</li>
            </Link>
            <Link to="/cookiepolicy">
              <li>Cookie policy</li>
            </Link>
          </ul>
        </nav>
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        {/* Reg Office */}
        <nav>
          <h6 className="font-semibold mb-2">Reg Office :</h6>
          <p className="text-sm leading-6">
            93/N, Mahishya Para, <br />
            Kaibarta Para, Khardah, <br />
            Kolkata, North 24 Parganas, <br />
            Pincode : 700117
          </p>
        </nav>

        {/* Branch Office */}
        <nav>
          <h6 className="font-semibold mb-2">Branch Office :</h6>
          <p className="text-sm leading-6">
            49 Creek Row, <br />
            Kolkata, West Bengal, <br />
            Pincode : 700014
          </p>
        </nav>

        {/* Social Links */}
        <nav>
          <h6 className="font-semibold mb-2">Social</h6>
          <div className="flex gap-4">
            {/* Facebook */}
            <a href="#" className="text-black">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
              </svg>
            </a>

            {/* YouTube */}
            <a href="#" className="text-black">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
              </svg>
            </a>

            {/* LinkedIn */}
            <a href="#" className="text-black">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M4.98 3.5C4.98 5 3.9 6 2.5 6S0 5 0 3.5 1.1 1 2.5 1s2.48 1 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.1c.5-1 1.8-2.3 3.9-2.3 4.1 0 4.9 2.7 4.9 6.2V24h-4v-8.5c0-2 0-4.5-2.7-4.5s-3.1 2.1-3.1 4.3V24h-4V8z"></path>
              </svg>
            </a>

            {/* Twitter (new, black) */}
            <a href="#" className="text-black">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M24 4.557a9.83 9.83 0 01-2.828.775A4.93 4.93 0 0023.337 3a9.864 9.864 0 01-3.127 1.195A4.918 4.918 0 0016.616 3c-2.732 0-4.95 2.268-4.95 5.067 0 .398.042.785.127 1.155C7.691 8.94 4.066 6.673 1.64 3.149a5.08 5.08 0 00-.67 2.548c0 1.753.87 3.3 2.19 4.203a4.904 4.904 0 01-2.24-.63v.064c0 2.448 1.693 4.49 3.946 4.953a4.935 4.935 0 01-2.237.086c.63 2.004 2.445 3.463 4.6 3.506A9.868 9.868 0 010 19.54a13.896 13.896 0 007.548 2.212c9.056 0 14.009-7.721 14.009-14.42 0-.22-.004-.439-.014-.657A10.078 10.078 0 0024 4.557z"></path>
              </svg>
            </a>
          </div>
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="text-center border-t border-gray-600 pt-4 pb-6 text-sm bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
        <p className="mb-1">
          © {new Date().getFullYear()} RVSS Group. All rights reserved.
        </p>
        <p className="mb-3 text-gray-300">
          Design & Developed by{" "}
          <span className="font-semibold">Sudeep Roy</span>
        </p>
        <div className="flex justify-center gap-4 text-xl">
          <a
            href="https://www.linkedin.com/in/sudeeproy19/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors duration-300"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/sudeeproy2000"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400 transition-colors duration-300"
          >
            <FaGithub />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
