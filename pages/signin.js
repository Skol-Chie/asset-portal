
import Head from 'next/head';

export default function Signin() {
  return (
    <>
      <Head>
        <style>{`
          @media (max-width: 700px) {
            .signin-root {
              flex-direction: column !important;
              height: auto !important;
            }
            .signin-form {
              width: 95vw !important;
              min-width: 0 !important;
              padding: 24px 8vw !important;
              box-shadow: none !important;
            }
            .signin-image {
              width: 95vw !important;
              margin-left: 0 !important;
              height: 220px !important;
            }
          }
        `}</style>
      </Head>
      <div className="signin-root" style={{ display: 'flex', height: '100vh', background: '#fff', boxSizing: 'border-box', margin: 0, padding: 0 }}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', minWidth: 0 }}>
        <div style={{ width: 520, minHeight: 600, background: 'transparent', borderRadius: 0, padding: '40px 32px', boxShadow: 'none', border: 'none', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h1 style={{ fontWeight: 700, fontSize: 30, marginBottom: 10 }}>Welcome Back <span role="img" aria-label="wave">👋</span></h1>
          <p style={{ color: '#444', marginBottom: 22, fontSize: 16 }}>Today is a new day. It's your day. You shape it.<br />Sign in to start managing your projects.</p>
          <form>
            <label style={{ fontWeight: 500, marginBottom: 4, display: 'block', fontSize: 15 }}>Email</label>
            <input type="email" placeholder="bursary.staff@aul.edu.ng" style={{ width: '100%', marginBottom: 12, padding: 10, borderRadius: 6, border: '1px solid #d3d3d3', fontSize: 15, background: '#f7f9fa' }} />
            <label style={{ fontWeight: 500, marginBottom: 4, display: 'block', fontSize: 15 }}>Password</label>
            <input type="password" placeholder="At least 8 characters" style={{ width: '100%', marginBottom: 12, padding: 10, borderRadius: 6, border: '1px solid #d3d3d3', fontSize: 15, background: '#f7f9fa' }} />
            <div style={{ textAlign: 'right', marginBottom: 24 }}>
              <a
                href="#"
                style={{
                  fontSize: 13,
                  color: '#1976d2',
                  textDecoration: 'underline',
                  fontWeight: 500,
                  transition: 'color 0.2s',
                  cursor: 'pointer',
                }}
                onMouseOver={e => (e.currentTarget.style.color = '#0d47a1')}
                onMouseOut={e => (e.currentTarget.style.color = '#1976d2')}
              >
                Forgot Password?
              </a>
            </div>
            <button
              type="submit"
              style={{
                width: '100%',
                background: '#1a2c38',
                color: '#fff',
                padding: 12,
                borderRadius: 6,
                border: 'none',
                fontWeight: 600,
                fontSize: 17,
                marginTop: 8,
                cursor: 'pointer',
                transition: 'background 0.2s',
              }}
              onMouseOver={e => (e.currentTarget.style.background = '#29465b')}
              onMouseOut={e => (e.currentTarget.style.background = '#1a2c38')}
            >
              Sign in
            </button>
          </form>
          <div style={{ display: 'flex', alignItems: 'center', margin: '18px 0' }}>
            <div style={{ flex: 1, height: 1, background: '#eee' }} />
            <span style={{ margin: '0 12px', color: '#888', fontSize: 14 }}>Or</span>
            <div style={{ flex: 1, height: 1, background: '#eee' }} />
          </div>
          <button
            style={{
              width: '100%',
              marginBottom: 16,
              background: '#f5f7fa',
              border: 'none',
              padding: 12,
              borderRadius: 6,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 500,
              fontSize: 16,
              boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
              color: '#222',
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
            onMouseOver={e => (e.currentTarget.style.background = '#e0e7ef')}
            onMouseOut={e => (e.currentTarget.style.background = '#f5f7fa')}
          >
            <img src="/g-logo.png" alt="Google" style={{ width: 20, marginRight: 8, verticalAlign: 'middle' }} />
            Sign in with Google
          </button>
          <div style={{ marginTop: 16, textAlign: 'center', fontSize: 15 }}>
            Don't you have an account?{' '}
            <a
              href="/signup"
              style={{
                color: '#1976d2',
                textDecoration: 'underline',
                fontWeight: 500,
                transition: 'color 0.2s',
                cursor: 'pointer',
              }}
              onMouseOver={e => (e.currentTarget.style.color = '#0d47a1')}
              onMouseOut={e => (e.currentTarget.style.color = '#1976d2')}
            >
              Sign up
            </a>
          </div>
          <div style={{ marginTop: 32, fontSize: 12, textAlign: 'center', color: '#888' }}>
            © 2025 ALL RIGHTS RESERVED
          </div>
        </div>
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'flex-start', minWidth: 0, background: '#fff', height: '100%', boxSizing: 'border-box' }}>
        <div style={{ width: 520, height: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.09)', marginLeft: '20px' }}>
          <img src="/anchor-university.jpg" alt="Anchor University" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 16 }} />
        </div>
      </div>
    </div>
    </>
  );
}
