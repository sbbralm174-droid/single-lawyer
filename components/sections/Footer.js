// components/sections/Footer.js
import Link from 'next/link';
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  MapPin, 
  Phone, 
  Mail,
  Scale
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary dark:bg-primary/95 text-white">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
          {/* Brand Column */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-accent rounded-lg">
                <Scale className="h-8 w-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Johnathan<span className="text-accent">.</span>Law</h2>
                <p className="text-sm text-gray-300">Legal Advocacy & Counsel</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6">
              Providing exceptional legal representation with integrity, dedication, 
              and a commitment to achieving the best possible outcomes for our clients.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/10 hover:bg-accent rounded-lg transition-colors duration-300">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 hover:bg-accent rounded-lg transition-colors duration-300">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 hover:bg-accent rounded-lg transition-colors duration-300">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 hover:bg-accent rounded-lg transition-colors duration-300">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-gray-300 hover:text-accent transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-accent transition-colors duration-300">
                  About
                </Link>
              </li>
              <li>
                <Link href="/practice-areas" className="text-gray-300 hover:text-accent transition-colors duration-300">
                  Practice Areas
                </Link>
              </li>
              <li>
                <Link href="/case-success" className="text-gray-300 hover:text-accent transition-colors duration-300">
                  Case Success
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-accent transition-colors duration-300">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-accent transition-colors duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">Services</h3>
            <ul className="space-y-4">
              <li className="text-gray-300 hover:text-accent transition-colors duration-300">
                Corporate Law
              </li>
              <li className="text-gray-300 hover:text-accent transition-colors duration-300">
                Litigation
              </li>
              <li className="text-gray-300 hover:text-accent transition-colors duration-300">
                Real Estate Law
              </li>
              <li className="text-gray-300 hover:text-accent transition-colors duration-300">
                Family Law
              </li>
              <li className="text-gray-300 hover:text-accent transition-colors duration-300">
                Intellectual Property
              </li>
              <li className="text-gray-300 hover:text-accent transition-colors duration-300">
                Employment Law
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6">Contact Info</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold">Office Address</h4>
                  <p className="text-gray-300">
                    123 Legal Avenue<br />
                    Suite 500<br />
                    New York, NY 10001
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Phone className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold">Phone Number</h4>
                  <a href="tel:+1234567890" className="text-gray-300 hover:text-accent transition-colors duration-300">
                    (123) 456-7890
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Mail className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold">Email Address</h4>
                  <a href="mailto:contact@lawyerwebsite.com" className="text-gray-300 hover:text-accent transition-colors duration-300">
                    contact@lawyerwebsite.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 pb-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {currentYear} Johnathan Law. All rights reserved.
            </p>
            
            <div className="flex space-x-6 text-sm text-gray-400">
              <Link href="/privacy-policy" className="hover:text-accent transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-accent transition-colors duration-300">
                Terms of Service
              </Link>
              <Link href="/disclaimer" className="hover:text-accent transition-colors duration-300">
                Legal Disclaimer
              </Link>
            </div>
          </div>
          
          <p className="text-gray-500 text-xs mt-4 text-center md:text-left">
            Attorney Advertising. This website is for informational purposes only and does not constitute legal advice.
            Prior results do not guarantee a similar outcome.
          </p>
        </div>
      </div>
    </footer>
  );
}