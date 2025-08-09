import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

const Contact = () => (
  <div className="min-h-screen bg-[#e6e6e6] flex flex-col justify-center items-center px-4 py-10">
    {/* Heading & Subtitle */}
    <h2 className="text-4xl font-bold text-center mb-2">Get In Touch</h2>
    <div className="h-1 w-16 bg-amber-500 mx-auto mb-4 rounded"></div>
    <p className="text-gray-600 text-center mb-12">
      Ready to capture your special moments? Let&apos;s discuss your photography needs
    </p>
    
    {/* Main Grid */}
    <div className="w-full max-w-4xl grid md:grid-cols-2 gap-10 bg-[#f5f5f5] p-6 rounded-xl shadow-lg">
      {/* Left: Form */}
      <form className="space-y-5">
        <h3 className="text-xl font-semibold mb-2">Send a Message</h3>
        <div>
          <label className="text-sm font-medium">Your Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            className="w-full mt-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Email Address</label>
          <input
            type="email"
            placeholder="Enter your email address"
            className="w-full mt-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Message</label>
          <textarea
            rows={4}
            placeholder="Tell me about your photography needs..."
            className="w-full mt-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded resize-none focus:outline-none focus:ring-2 focus:ring-amber-500"
          ></textarea>
        </div>
        <button
          type="submit"
          className="bg-amber-600 text-white font-semibold py-2 rounded flex items-center justify-center gap-2 w-full hover:bg-amber-700 transition"
        >
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 12l16-8m0 0v16m0-16L4 12"/></svg>
          Send Message
        </button>
      </form>

      {/* Right: Contact Info */}
      <div className="flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
          <div className="flex items-center gap-3 mb-3">
            <span className="p-2 bg-amber-100 rounded-full">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke=" #fbbf24"><path strokeWidth="2" d="M16 2H8a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z"/><path strokeWidth="2" d="m22 6-10 7L2 6"/></svg>
            </span>
            <span className="text-gray-800">
              sarah@sarahmitchellphotography.com
            </span>
          </div>
          <div className="flex items-center gap-3 mb-6">
            <span className="p-2 bg-amber-100 rounded-full">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#fbbf24"><path strokeWidth="2" d="M17 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z"/><path strokeWidth="2" d="m22 6-10 7L2 6"/></svg>
            </span>
            <span className="text-amber-600 font-semibold">
              +91 9192939495
            </span>
          </div>
          <h4 className="font-semibold mb-2">Follow Me</h4>
          <div className="flex gap-3">
            <a href="#" aria-label="Instagram" className="p-2 bg-gray-100 rounded-full hover:bg-[#d3734d] transition">
              <FaInstagram className="text-gray-700 text-xl" />
            </a>
            <a href="#" aria-label="Facebook" className="p-2 bg-gray-100 rounded-full hover:bg-[#d3734d]  transition">
              <FaFacebookF className="text-gray-700 text-xl " />
            </a>
            <a href="#" aria-label="Twitter" className="p-2 bg-gray-100 rounded-full hover:bg-[#d3734d] transition">
              <FaTwitter className="text-gray-700 text-xl" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Contact;
