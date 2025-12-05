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
      <div className="signup-root" style={{ display: 'flex', minHeight: '100vh', background: '#fff', boxSizing: 'border-box', margin: 0, padding: 0, position: 'relative', flexDirection: 'row' }}>
        {/* Mobile BG image */}
        <img src="/anchor-university.jpg" alt="Anchor University" className="signup-bg" style={{ display: 'none' }} />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', minWidth: 0, position: 'relative' }}>
          <div ref={formRef} id="signup-form" className="signup-form" style={{
            width: 520,
            background: 'linear-gradient(135deg, #f5f7fa 0%, #e3e8ee 100%)',
            borderRadius: 18,
            padding: '48px 40px',
            boxShadow: '0 6px 32px rgba(25, 118, 210, 0.10)',
            border: 'none',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            gap: 18,
            position: 'relative',
          }}>
          <h1 style={{ fontWeight: 700, fontSize: 30, marginBottom: 10 }}>Hello There!!! <span role="img" aria-label="wave">👋</span></h1>
          <p style={{ color: '#444', marginBottom: 22, fontSize: 16 }}>Today is a new day. It's your day. You shape it.<br />Sign up to start managing your assets.</p>
          <button
            style={{
              width: '100%',
              marginBottom: 16,
              background: '#ffffffff',
              border: '1px solid #e3e8ee',
              padding: '10px 0',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 500,
              fontSize: 16,
              boxShadow: '0 2px 8px rgba(60, 64, 67, 0.08)',
              color: '#444',
              cursor: 'pointer',
              transition: 'box-shadow 0.2s, border 0.2s',
              gap: 10,
            }}
            onMouseOver={e => {
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(60, 64, 67, 0.13)';
              e.currentTarget.style.border = '1.5px solid #d3d3d3';
            }}
            onMouseOut={e => {
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(60, 64, 67, 0.08)';
              e.currentTarget.style.border = '1px solid #e3e8ee';
            }}
          >
            <img src="/g-logo.png" alt="Google" style={{ width: 22, height: 22, marginRight: 10, background: 'none', verticalAlign: 'middle', display: 'inline-block' }} />
            <span style={{ fontWeight: 500, fontSize: 16, color: '#444', letterSpacing: 0.1 }}>Sign in with Google</span>
          </button>
          <div style={{ display: 'flex', alignItems: 'center', margin: '18px 0' }}>
            <div style={{ flex: 1, height: 1, background: '#eee' }} />
            <span style={{ margin: '0 12px', color: '#888', fontSize: 14 }}>Or</span>
            <div style={{ flex: 1, height: 1, background: '#eee' }} />
          </div>
          <form>
            <label style={{ fontWeight: 600, marginBottom: 6, display: 'block', fontSize: 16, color: '#1976d2' }}>Email</label>
            <input type="email" placeholder="bursary.staff@aul.edu.ng" style={{
              width: '100%',
              marginBottom: 16,
              padding: '12px 14px',
              borderRadius: 8,
              border: '1.5px solid #d3d3d3',
              fontSize: 16,
              background: '#f7f9fa',
              boxShadow: '0 1px 4px rgba(25, 118, 210, 0.04)',
              outline: 'none',
              transition: 'border 0.2s',
            }}
            onFocus={e => (e.currentTarget.style.border = '1.5px solid #1976d2')}
            onBlur={e => (e.currentTarget.style.border = '1.5px solid #d3d3d3')}
            />
            <label style={{ fontWeight: 600, marginBottom: 6, display: 'block', fontSize: 16, color: '#1976d2' }}>Password</label>
            <input type="password" placeholder="At least 8 characters" style={{
              width: '100%',
              marginBottom: 16,
              padding: '12px 14px',
              borderRadius: 8,
              border: '1.5px solid #d3d3d3',
              fontSize: 16,
              background: '#f7f9fa',
              boxShadow: '0 1px 4px rgba(25, 118, 210, 0.04)',
              outline: 'none',
              transition: 'border 0.2s',
            }}
            onFocus={e => (e.currentTarget.style.border = '1.5px solid #1976d2')}
            onBlur={e => (e.currentTarget.style.border = '1.5px solid #d3d3d3')}
            />
            <label style={{ fontWeight: 600, marginBottom: 6, display: 'block', fontSize: 16, color: '#1976d2' }}>Username</label>
            <input type="text" placeholder="Bursary_admin" style={{
              width: '100%',
              marginBottom: 24,
              padding: '12px 14px',
              borderRadius: 8,
              border: '1.5px solid #d3d3d3',
              fontSize: 16,
              background: '#f7f9fa',
              boxShadow: '0 1px 4px rgba(25, 118, 210, 0.04)',
              outline: 'none',
              transition: 'border 0.2s',
            }}
            onFocus={e => (e.currentTarget.style.border = '1.5px solid #1976d2')}
            onBlur={e => (e.currentTarget.style.border = '1.5px solid #d3d3d3')}
            />
            <button
              type="submit"
              style={{
                width: '100%',
                background: 'linear-gradient(90deg, #1976d2 0%, #1a2c38 100%)',
                color: '#fff',
                padding: '14px 0',
                borderRadius: 8,
                border: 'none',
                fontWeight: 700,
                fontSize: 18,
                marginTop: 8,
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(25, 118, 210, 0.10)',
                transition: 'background 0.2s',
              }}
              onMouseOver={e => (e.currentTarget.style.background = 'linear-gradient(90deg, #1565c0 0%, #29465b 100%)')}
              onMouseOut={e => (e.currentTarget.style.background = 'linear-gradient(90deg, #1976d2 0%, #1a2c38 100%)')}
            >
              Sign up
            </button>
          </form>
          <div style={{ marginTop: 16, textAlign: 'center', fontSize: 15 }}>
            <span style={{ color: '#444', fontWeight: 500 }}>
              Already have an account?
            </span>
            <a
              href="/signin"
              style={{
                marginLeft: 8,
                color: '#fff',
                background: '#1976d2',
                padding: '6px 18px',
                borderRadius: 6,
                fontWeight: 600,
                textDecoration: 'none',
                boxShadow: '0 1px 4px rgba(25, 118, 210, 0.08)',
                transition: 'background 0.2s, color 0.2s',
                cursor: 'pointer',
                fontSize: 15,
                display: 'inline-block',
              }}
              onMouseOver={e => {
                e.currentTarget.style.background = '#0d47a1';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseOut={e => {
                e.currentTarget.style.background = '#1976d2';
                e.currentTarget.style.color = '#fff';
              }}
            >
              Sign in here
            </a>
            <div style={{ marginTop: 6, color: '#888', fontSize: 13 }}>
              If you already have an account, just click the button above to sign in and get started!
            </div>
          </div>
          <div style={{ width: '100%', textAlign: 'center', color: '#888', fontSize: 13, marginTop: 28 }}>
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
