import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchEventsData } from '../data/api';
import { Search, Calendar, MapPin, Users, Ticket, Filter } from 'lucide-react';
import './Events.css';

export default function Events() {
    const [allEvents, setAllEvents] = useState([]);
    const [highlightedIndices, setHighlightedIndices] = useState([]);
    const [loading, setLoading] = useState(true);

    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('All');

    const [carouselIndex, setCarouselIndex] = useState(0);
    const [isAutoPlay, setIsAutoPlay] = useState(true);
    const autoPlayRef = useRef(null);

    const navigate = useNavigate();

    // Fetch data
    const loadData = async () => {
        try {
            const response = await fetchEventsData();
            const all = response.data.allEventCards;
            const highlighted = response.data.hilightedEventCards.slice(0, 5); // strict max 5

            setAllEvents(all);
            setHighlightedIndices(highlighted);
            setLoading(false);
        } catch (error) {
            console.error("Failed to load events:", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
        // Refresh every 5 minutes
        const interval = setInterval(() => {
            loadData();
        }, 5 * 60 * 1000);
        return () => clearInterval(interval);
    }, []);

    // Carousel auto-play
    useEffect(() => {
        if (loading || highlightedIndices.length === 0) return;

        if (isAutoPlay) {
            autoPlayRef.current = setInterval(() => {
                setCarouselIndex((prev) => (prev + 1) % highlightedIndices.length);
            }, 4000); // changes every 4 seconds
        }

        return () => {
            if (autoPlayRef.current) clearInterval(autoPlayRef.current);
        };
    }, [isAutoPlay, highlightedIndices, loading, carouselIndex]);

    const handleNumberClick = (idx) => {
        setIsAutoPlay(false); // stop animation on click
        setCarouselIndex(idx);
    };

    const handleCardClick = (id) => {
        navigate(`/event/${id}`);
    };

    if (loading) {
        return (
            <div className="container loading-state">
                <div className="spinner"></div>
                <p>Curating Premium Events...</p>
            </div>
        );
    }

    // Get Highlighted Event Objects
    const highlightedEvents = highlightedIndices
        .map(idx => allEvents[idx])
        .filter(Boolean); // safety check

    // Derived filter list
    const filteredEvents = allEvents.filter(event => {
        const matchesSearch = event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            event.location.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCat = filterCategory === 'All' || event.category === filterCategory;
        return matchesSearch && matchesCat;
    });

    const categories = ['All', ...new Set(allEvents.map(e => e.category))];

    return (
        <div className="events-page">
            {/* Hero Banner Section */}
            <section className="hero-banner">
                <div className="hero-content container animate-fade-in">
                    <h1>Discover Your Next <span className="text-gradient">Experience</span></h1>
                    <p>The premium portal for the world's most exclusive tech and business events.</p>
                </div>
                <div className="hero-overlay"></div>
            </section>

            {/* Highlighted Events Carousel Section */}
            {highlightedEvents.length > 0 && (
                <section className="highlighted-section container">
                    <div className="section-header">
                        <h2>Highlighted Events</h2>
                        <div className="pulse-indicator">
                            <span className="pulse-dot"></span> Live
                        </div>
                    </div>

                    <div className="carousel-container">
                        <div
                            className="carousel-track"
                            style={{ transform: `translateX(-${carouselIndex * 100}%)` }}
                        >
                            {highlightedEvents.map((event, idx) => (
                                <div
                                    key={`highlight-${event.id}-${idx}`}
                                    className="carousel-slide"
                                >
                                    <div
                                        className="carousel-card glass-card"
                                        onClick={() => handleCardClick(event.id)}
                                    >
                                        <img src={event.image} alt={event.name} className="carousel-image" loading="lazy" />
                                        <div className="carousel-card-content">
                                            <span className="event-badge">{event.category}</span>
                                            <h3>{event.name}</h3>
                                            <div className="event-meta">
                                                <span><Calendar size={16} /> {event.time}</span>
                                                <span><MapPin size={16} /> {event.location}</span>
                                                <span><Users size={16} /> {event.registered} Registered</span>
                                            </div>
                                            <button className="book-btn">Get Tickets <Ticket size={16} /></button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Numeric controls */}
                        <div className="carousel-controls">
                            {highlightedEvents.map((_, idx) => (
                                <button
                                    key={`control-${idx}`}
                                    className={`num-btn ${carouselIndex === idx ? 'active' : ''}`}
                                    onClick={() => handleNumberClick(idx)}
                                >
                                    {idx + 1}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* All Events filtering and List */}
            <section className="all-events-section container">
                <div className="section-header">
                    <h2>All Events</h2>
                </div>

                <div className="filters-bar glass">
                    <div className="search-box">
                        <Search size={20} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search by name or location..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="category-filter">
                        <Filter size={20} className="filter-icon" />
                        <select
                            value={filterCategory}
                            onChange={(e) => setFilterCategory(e.target.value)}
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="events-grid">
                    {filteredEvents.map(event => (
                        <div
                            key={event.id}
                            className="event-card glass-card animate-fade-in"
                            onClick={() => handleCardClick(event.id)}
                        >
                            <div className="event-card-img-wrapper">
                                <img src={event.image} alt={event.name} loading="lazy" />
                                <span className="event-badge">{event.category}</span>
                            </div>
                            <div className="event-card-body">
                                <h3>{event.name}</h3>
                                <div className="event-meta list-meta">
                                    <span><Calendar size={14} /> {event.time}</span>
                                    <span><MapPin size={14} /> {event.location}</span>
                                    <span><Users size={14} /> {event.registered} Registered</span>
                                </div>
                            </div>
                        </div>
                    ))}
                    {filteredEvents.length === 0 && (
                        <div className="no-results">No events found matching your criteria.</div>
                    )}
                </div>
            </section>
        </div>
    );
}
