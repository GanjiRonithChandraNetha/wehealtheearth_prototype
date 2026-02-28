export default function ContactUs() {
    return (
        <div className="container animate-fade-in" style={{ paddingTop: '40px' }}>
            <h1>Contact Us</h1>
            <div className="glass-card" style={{ marginTop: '40px', padding: '40px', maxWidth: '600px' }}>
                <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Have questions? Reach out to our team.</p>
                <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <input type="text" placeholder="Name" style={{ padding: '15px', borderRadius: '8px', background: 'var(--surface)', border: '1px solid var(--border)', color: 'white' }} />
                    <input type="email" placeholder="Email" style={{ padding: '15px', borderRadius: '8px', background: 'var(--surface)', border: '1px solid var(--border)', color: 'white' }} />
                    <textarea placeholder="Message" rows={5} style={{ padding: '15px', borderRadius: '8px', background: 'var(--surface)', border: '1px solid var(--border)', color: 'white' }} />
                    <button style={{ padding: '15px', background: 'var(--primary)', color: 'white', borderRadius: '8px', fontWeight: 'bold' }}>Send Message</button>
                </form>
            </div>
        </div>
    );
}
