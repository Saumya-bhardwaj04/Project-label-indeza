export default function OfflineStore() {
    return (
      <section className="offline-store" style={{ padding: '80px 0', backgroundColor: '#ffffff' }}>
        <div className="offline-store-grid" style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '0 40px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
        }}>
  
          {/* Left: Store Image */}
          <img
            src="/photos/offline-store.png"
            alt="Label Indeza Store"
            className="offline-store-image"
            style={{
              width: '100%',
              height: '380px',
              objectFit: 'cover',
              display: 'block',
            }}
          />
  
          {/* Right: Store Info */}
          <div className="offline-store-content" style={{ textAlign: 'center' }}>
  
            {/* Eyebrow */}
            <p style={{
              fontSize: '11px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#8C7B6B',
              marginBottom: '16px',
              fontFamily: 'var(--font-dmsans)',
            }}>
              Shop Offline
            </p>
  
            {/* Store Name */}
            <h2 style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: '52px',
              fontWeight: 400,
              color: '#1A1A1A',
              lineHeight: 1.1,
              marginBottom: '24px',
            }}>
              Label Indeza
            </h2>
  
            {/* Address */}
            <p style={{
              fontSize: '14px',
              fontWeight: 600,
              color: '#1A1A1A',
              lineHeight: 1.7,
              marginBottom: '16px',
              fontFamily: 'var(--font-dmsans)',
            }}>
              GF-5, Plot no. 478, opp. Shipra Srishti,<br />
              Niti Khand 2, Indirapuram,<br />
              Ghaziabad, Uttar Pradesh 201014
            </p>
  
            {/* Note 1 */}
            <p style={{
              fontSize: '13px',
              color: '#5C5C5C',
              marginBottom: '10px',
              fontFamily: 'var(--font-dmsans)',
            }}>
              New drop comes offline first
            </p>
  
            {/* Note 2 */}
            <p style={{
              fontSize: '13px',
              color: '#5C5C5C',
              marginBottom: '32px',
              fontFamily: 'var(--font-dmsans)',
            }}>
              {/* Exchange <strong>NOT</strong> facilitated at any <strong>OFFLINE</strong> store */}
            </p>
  
            {/* Direction Button — matches original pink border style */}
            <a
              href="https://maps.google.com/?q=GF-5+Plot+478+Shipra+Srishti+Niti+Khand+2+Indirapuram+Ghaziabad"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                padding: '14px 48px',
                border: '1px solid #E8BCB9',
                fontSize: '11px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#1A1A1A',
                textDecoration: 'none',
                fontFamily: 'var(--font-dmsans)',
                fontWeight: 500,
              }}
            >
              Direction
            </a>
  
          </div>
        </div>
      </section>
    );
  }