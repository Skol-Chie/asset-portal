import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
        <style>{`
          @media (max-width: 700px) {
            .landing-content h1 {
              font-size: 2rem !important;
            }
            .landing-content p {
              font-size: 1rem !important;
              max-width: 90vw !important;
            }
            .landing-content .landing-buttons {
              flex-direction: column !important;
              gap: 16px !important;
            }
            .landing-content a {
              font-size: 1rem !important;
              padding: 12px 24px !important;
              width: 80vw !important;
              text-align: center !important;
            }
          }
        `}</style>
      </Head>
      <div style={{
        minHeight: '100vh',
        width: '100vw',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'Inter, sans-serif',
      }}>
        <img
          src="public\anchor-university.jpg"
          alt="Anchor University"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            objectFit: 'cover',
            zIndex: 1,
          }}
        />
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(10, 53, 118, 0.65)',
          zIndex: 2,
        }} />
        <div className="landing-content" style={{
          position: 'relative',
          zIndex: 3,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <h1 style={{
            color: '#fff',
            fontWeight: 700,
            fontSize: 48,
            letterSpacing: 1,
            textShadow: '0 2px 16px rgba(0,0,0,0.25)',
            marginBottom: 16,
          }}>
            Welcome to Asset Portal
          </h1>
          <p style={{
            color: '#e0e7ef',
            fontSize: 22,
            fontWeight: 500,
            marginBottom: 40,
            textAlign: 'center',
            maxWidth: 480,
            textShadow: '0 1px 8px rgba(0,0,0,0.18)',
          }}>
            Manage your university assets with ease and style.
          </p>
          <div className="landing-buttons" style={{ display: 'flex', gap: 24 }}>
            <a
              href="/signup"
              style={{
                padding: '16px 40px',
                background: 'linear-gradient(90deg, #1976d2 0%, #0a3576 100%)',
                color: '#fff',
                borderRadius: 8,
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: 20,
                boxShadow: '0 2px 12px rgba(0,0,0,0.12)',
                transition: 'background 0.2s, transform 0.2s',
                border: 'none',
                outline: 'none',
                cursor: 'pointer',
              }}
              onMouseOver={e => {
                e.currentTarget.style.background = 'linear-gradient(90deg, #0a3576 0%, #1976d2 100%)';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseOut={e => {
                e.currentTarget.style.background = 'linear-gradient(90deg, #1976d2 0%, #0a3576 100%)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              Sign Up
            </a>
            <a
              href="/signin"
              style={{
                padding: '16px 40px',
                background: 'rgba(255,255,255,0.12)',
                color: '#fff',
                borderRadius: 8,
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: 20,
                boxShadow: '0 2px 12px rgba(0,0,0,0.12)',
                transition: 'background 0.2s, transform 0.2s',
                border: '2px solid #fff',
                outline: 'none',
                cursor: 'pointer',
              }}
              onMouseOver={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.22)';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseOut={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.12)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              Sign In
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
