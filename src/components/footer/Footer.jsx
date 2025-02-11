import { Link } from 'react-router';
import logo from '../../assets/logo.png'

const Footer = () => {
  return (
    <footer className="w-full bg-amber-50">
      {/* Container */}
      <div className="max-w-[2520px] mx-auto xl:px-20 md:px-10 sm:px-2 px-4 py-16">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Logo and Description Section */}
          <div className="lg:col-span-2">
            <div className="flex flex-col gap-6">
              <Link to="/" className="flex items-center space-x-3">
                <img src={logo} alt="logo" className="w-16 sm:w-20" />
                <span className="text-xl font-bold">Your Store</span>
              </Link>
              <p className="text-gray-600 max-w-sm">
                Your one-stop shop for all your needs. Quality products, great prices, and excellent service.
              </p>
              {/* Social Links */}
              <div className="flex gap-4 mt-4">
                <Link to="#" className="p-2 bg-amber-100 rounded-full hover:bg-amber-200 transition-colors">
                  <i className='bx bxl-facebook text-xl'></i>
                </Link>
                <Link to="#" className="p-2 bg-amber-100 rounded-full hover:bg-amber-200 transition-colors">
                  <i className='bx bxl-twitter text-xl'></i>
                </Link>
                <Link to="#" className="p-2 bg-amber-100 rounded-full hover:bg-amber-200 transition-colors">
                  <i className='bx bxl-instagram text-xl'></i>
                </Link>
                <Link to="#" className="p-2 bg-amber-100 rounded-full hover:bg-amber-200 transition-colors">
                  <i className='bx bxl-linkedin text-xl'></i>
                </Link>
              </div>
            </div>
          </div>

          {/* Quick Links Sections */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Solutions</h3>
            <div className="flex flex-col space-y-2">
              <Link to="#" className="footer-link">Marketing</Link>
              <Link to="#" className="footer-link">Analytics</Link>
              <Link to="#" className="footer-link">Commerce</Link>
              <Link to="#" className="footer-link">Insights</Link>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold">Support</h3>
            <div className="flex flex-col space-y-2">
              <Link to="#" className="footer-link">Pricing</Link>
              <Link to="#" className="footer-link">Documentation</Link>
              <Link to="#" className="footer-link">Guides</Link>
              <Link to="#" className="footer-link">API Status</Link>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold">Company</h3>
            <div className="flex flex-col space-y-2">
              <Link to="#" className="footer-link">About</Link>
              <Link to="#" className="footer-link">Blog</Link>
              <Link to="#" className="footer-link">Jobs</Link>
              <Link to="#" className="footer-link">Press</Link>
              <Link to="#" className="footer-link">Partners</Link>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-2">
              <h3 className="text-xl font-bold">Subscribe to our newsletter</h3>
              <p className="text-gray-600">Stay updated with our latest offers and products</p>
            </div>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">
              © {new Date().getFullYear()} Your Store. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              <Link to="#" className="footer-link">Terms of Service</Link>
              <Link to="#" className="footer-link">Privacy Policy</Link>
              <Link to="#" className="footer-link">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>

      
    </footer>
  )
}

export default Footer
