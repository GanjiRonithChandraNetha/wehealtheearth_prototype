import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import logoLight from '../assets/logos/logo_1.jpg';
import logoDark from '../assets/logos/logo_2.png';
import './Footer.css';

export default function Footer() {
    const { isDarkMode } = useTheme();
    return (
        <footer className="footer glass">
            <div className="container footer-container">
                <div className="footer-section about">
                    <Link to="/" className="footer-logo">
                        <img
                            src={isDarkMode ? logoDark : logoLight}
                            alt="Estah The Counsel Logo"
                            style={{ height: '50px', objectFit: 'contain' }}
                        />
                    </Link>
                    <p className="about-text">
                        <strong>About Us:</strong> Estah The Counsel is your premier platform to discover top-notch events globally.
                        Experience the vibrant world of events curated exclusively to spark your passion and foster connections.
                    </p>
                </div>

                <div className="footer-section links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link to="/">Events</Link></li>
                        <li><Link to="/gallery">Gallery</Link></li>
                        <li><Link to="/blogs">Blogs</Link></li>
                        <li><Link to="/redeem">Redeem Credits</Link></li>
                    </ul>
                </div>

                <div className="footer-section contact">
                    <h3>Contact Detail</h3>
                    <ul>
                        <li><MapPin size={18} /> 123 Event Street, Silicon Valley, CA</li>
                        <li><Phone size={18} /> +1 (555) 123-4567</li>
                        <li><Mail size={18} /> support@eventhub.com</li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} EventHub. All Rights Reserved.</p>
            </div>
        </footer>
    );
}
