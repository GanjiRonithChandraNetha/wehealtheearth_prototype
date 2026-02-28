export default function RedeemCredits() {
    return (
        <div className="container animate-fade-in" style={{ paddingTop: '40px' }}>
            <h1>Redeem Credits</h1>
            <p style={{ color: 'var(--text-muted)', marginTop: '20px' }}>Use your earned credits to unlock exclusive VIP event access.</p>

            <div className="glass-card" style={{ marginTop: '40px', padding: '40px', maxWidth: '400px', textAlign: 'center' }}>
                <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '10px' }}>150</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Credits Available</p>
                <button style={{ padding: '12px 24px', background: 'var(--surface-hover)', border: '1px solid var(--primary)', color: 'var(--primary)', borderRadius: '8px', fontWeight: 'bold', width: '100%' }}>View Rewards</button>
            </div>
        </div>
    );
}
