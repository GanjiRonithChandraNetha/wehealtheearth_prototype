import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Users, Ticket } from 'lucide-react';

export default function EventPoster() {
    const { id } = useParams();

    // Mock specific data
    return (
        <div className="container animate-fade-in" style={{ paddingTop: '20px' }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', marginBottom: '30px' }}>
                <ArrowLeft size={20} /> Back to Events
            </Link>

            <div className="glass-card" style={{ overflow: 'hidden' }}>
                <div style={{ width: '100%', height: '400px', background: 'linear-gradient(45deg, #1e1b4b, #4c1d95)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                    <h1 style={{ fontSize: '3rem', zIndex: 2, textAlign: 'center', padding: '0 20px' }}>Event Details #{id}</h1>
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1 }} />
                </div>

                <div style={{ padding: '40px' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginBottom: '30px', color: 'var(--text-muted)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Calendar size={20} /> Oct 24, 2026 - 8:00 PM</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><MapPin size={20} /> Silicon Valley Convention Center</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Users size={20} /> 542 Registered</div>
                    </div>

                    <p style={{ lineHeight: '1.8', color: 'var(--text-muted)', marginBottom: '40px' }}>
                        Experience the ultimate gathering of tech enthusiasts, visionaries, and industry leaders.
                        This exclusive event will feature keynote speakers, interactive workshops, and unparalleled networking opportunities.
                    </p>

                    <button style={{
                        display: 'inline-flex', alignItems: 'center', gap: '10px',
                        padding: '16px 32px', background: 'var(--primary)', color: 'white',
                        borderRadius: '12px', fontWeight: 'bold', fontSize: '1.1rem',
                        boxShadow: '0 0 20px var(--primary-glow)', transition: 'transform 0.2s', cursor: 'pointer'
                    }}>
                        <Ticket size={24} /> Buy Tickets Now
                    </button>
                </div>
            </div>
        </div>
    );
}
