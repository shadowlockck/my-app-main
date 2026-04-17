import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t">
      <div className="max-w-6xl mx-auto px-4 md:px-10 py-8">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-bold text-lg mb-2">DevLogin</h3>
            <p className="text-sm text-gray-500 max-w-xs">
              Tournament platform for developers and gamers
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-3 gap-6 md:gap-10 text-sm">
            <div>
              <p className="font-medium mb-3">Product</p>
              <ul className="space-y-2 text-gray-500">
                <li><Link to="/tournaments" className="hover:text-primary transition">Features</Link></li>
                <li><Link to="/tournaments" className="hover:text-primary transition">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <p className="font-medium mb-3">Company</p>
              <ul className="space-y-2 text-gray-500">
                <li><a href="#" className="hover:text-primary transition">About</a></li>
                <li><a href="#" className="hover:text-primary transition">Careers</a></li>
              </ul>
            </div>

            <div>
              <p className="font-medium mb-3">Support</p>
              <ul className="space-y-2 text-gray-500">
                <li><a href="#" className="hover:text-primary transition">Help Center</a></li>
                <li><a href="#" className="hover:text-primary transition">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} DevLogin. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition">Privacy</a>
            <a href="#" className="hover:text-primary transition">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
