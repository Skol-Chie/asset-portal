
import React, { useRef, useEffect, useState } from 'react';
import Head from 'next/head';

export default function Signup() {
  const formRef = useRef(null);
  const [formHeight, setFormHeight] = useState(null);

  useEffect(() => {
    if (formRef.current) {
      setFormHeight(formRef.current.offsetHeight);
    }
  }, []);

  return (
    <>
      <Head>
        <style>{`
          @media (max-width: 700px) {
            .signup-root {
              flex-direction: column !important;
              height: auto !important;
              position: relative !important;
              background: none !important;
            }
            .signup-bg {
              display: block !important;
              position: absolute !important;
              top: 0; left: 0; width: 100vw; height: 100vh;
              z-index: 1;
              object-fit: cover;
              border-radius: 0 !important;
            }
            .signup-form {
              position: relative !important;
              z-index: 2 !important;
              width: 95vw !important;
              min-width: 0 !important;
              padding: 24px 8vw !important;
              box-shadow: none !important;
              background: rgba(255,255,255,0.95) !important;
              border-radius: 16px !important;
              margin: 0 auto !important;
            }
            .signup-image {
              display: none !important;
            }
          }
          @media (min-width: 701px) {
            .signup-bg {
              display: none !important;
            }
            .signup-image {
              display: flex !important;
            }
          }
        `}</style>
      </Head>
      <div className="signup-root" style={{ display: 'flex', height: '100vh', background: '#fff', boxSizing: 'border-box', margin: 0, padding: 0, position: 'relative' }}>
        {/* Mobile BG image */}
        <img src="/anchor-university.jpg" alt="Anchor University" className="signup-bg" style={{ display: 'none' }} />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', minWidth: 0 }}>
          <div ref={formRef} id="signup-form" className="signup-form" style={{ width: 520, background: '#fff', borderRadius: 10, padding: '40px 32px', boxShadow: '0 2px 16px rgba(0,0,0,0.07)', border: 'none', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          {/* ...existing code... */}
          <h1 style={{ fontWeight: 700, fontSize: 30, marginBottom: 10 }}>Hello There!!! <span role="img" aria-label="wave">👋</span></h1>
          <p style={{ color: '#444', marginBottom: 22, fontSize: 16 }}>Today is a new day. It's your day. You shape it.<br />Sign up to start managing your assets.</p>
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
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" style={{ width: 20, marginRight: 8, verticalAlign: 'middle' }} />
            Sign in with Google
          </button>
          <div style={{ display: 'flex', alignItems: 'center', margin: '18px 0' }}>
            <div style={{ flex: 1, height: 1, background: '#eee' }} />
            <span style={{ margin: '0 12px', color: '#888', fontSize: 14 }}>Or</span>
            <div style={{ flex: 1, height: 1, background: '#eee' }} />
          </div>
          <form>
            <label style={{ fontWeight: 500, marginBottom: 4, display: 'block', fontSize: 15 }}>Email</label>
            <input type="email" placeholder="bursary.staff@aul.edu.ng" style={{ width: '100%', marginBottom: 12, padding: 10, borderRadius: 6, border: '1px solid #d3d3d3', fontSize: 15, background: '#f7f9fa' }} />
            <label style={{ fontWeight: 500, marginBottom: 4, display: 'block', fontSize: 15 }}>Password</label>
            <input type="password" placeholder="At least 8 characters" style={{ width: '100%', marginBottom: 12, padding: 10, borderRadius: 6, border: '1px solid #d3d3d3', fontSize: 15, background: '#f7f9fa' }} />
            <label style={{ fontWeight: 500, marginBottom: 4, display: 'block', fontSize: 15 }}>Username</label>
            <input type="text" placeholder="Bursary_admin" style={{ width: '100%', marginBottom: 24, padding: 10, borderRadius: 6, border: '1px solid #d3d3d3', fontSize: 15, background: '#f7f9fa' }} />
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
              Sign up
            </button>
          </form>
          <div style={{ marginTop: 16, textAlign: 'center', fontSize: 15 }}>
            Already have an account?{' '}
            <a
              href="/signin"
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
              Sign in
            </a>
          </div>
          <div style={{ marginTop: 'auto', fontSize: 12, textAlign: 'center', color: '#888', width: '100%' }}>
            © 2025 ALL RIGHTS RESERVED
          </div>
        </div>
      </div>
      <div className="signup-image" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'flex-start', minWidth: 0, background: '#fff', height: '100%', boxSizing: 'border-box' }}>
        <div style={{ width: 520, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 12, overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.09)', marginLeft: '10px', height: formHeight ? formHeight : 'auto' }}>
          <img src="/anchor-university.jpg" alt="Anchor University" style={{ width: '100%', height: formHeight ? formHeight : 'auto', objectFit: 'cover', borderRadius: 12 }} />
        </div>
      </div>
    </div>
    </>
  );
}
