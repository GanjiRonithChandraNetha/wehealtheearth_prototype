import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import logoLight from '../assets/logos/logo_1.jpg';
import logoDark from '../assets/logos/logo_2.png';
import './Navbar.css';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { isDarkMode, toggleTheme } = useTheme();

    const toggleMenu = () => setIsOpen(!isOpen);

    const navItems = [
        { path: '/', label: 'Events' },
        { path: '/gallery', label: 'Gallery' },
        { path: '/blogs', label: 'Blogs' },
        { path: '/contact', label: 'Contact Us' },
        { path: '/redeem', label: 'Redeem Credits' },
    ];

    return (
        <header className="navbar glass">
            <div className="container nav-container">
                <NavLink to="/" className="logo">
                    <img
                        src={isDarkMode ? logoDark : logoLight}
                        alt="Estah The Counsel Logo"
                        className="logo-icon-img"
                        style={{ height: '40px', objectFit: 'contain' }}
                    />
                    <h3>Estah Society</h3>
                </NavLink>

                <nav className={`nav-links ${isOpen ? 'open' : ''}`}>
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                            onClick={() => setIsOpen(false)}
                        >
                            {item.label}
                        </NavLink>
                    ))}
                    <button
                        onClick={toggleTheme}
                        className="theme-toggle"
                        aria-label="Toggle Theme"
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '50%', background: 'var(--surface)', border: '1px solid var(--border)', transition: 'var(--transition)' }}
                    >
                        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                </nav>

                <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle Menu">
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </header>
    );
}
