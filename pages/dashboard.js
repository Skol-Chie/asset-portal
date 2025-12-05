

import Link from 'next/link';
import { useRouter } from 'next/router';
import Head from 'next/head';


export default function Dashboard() {
  const router = useRouter();
  const handleLogout = () => {
    router.push('/');
  };
  return (
    <>
      <Head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <style>{`
          @media (max-width: 900px) {
            .dashboard-root {
              flex-direction: column !important;
              height: auto !important;
            }
            .dashboard-sidebar {
              width: 100vw !important;
              min-width: 0 !important;
              position: static !important;
              padding: 16px 0 0 0 !important;
              align-items: flex-start !important;
            }
            .dashboard-main {
              margin: 16px !important;
              padding: 16px !important;
            }
            .dashboard-cards {
              flex-direction: column !important;
              gap: 16px !important;
            }
            .dashboard-charts {
              flex-direction: column !important;
              gap: 16px !important;
            }
          }
        `}</style>
      </Head>
      <div className="dashboard-root" style={{ display: 'flex', height: '100vh', background: '#f5f7fa', fontFamily: 'Inter, sans-serif' }}>
        <aside style={{ width: 240, background: '#0a3576', color: '#fff', padding: '32px 0 0 0', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', minHeight: '100vh' }}>
          <img src="/anchor-university.jpg" alt="Logo" style={{ width: 120, marginBottom: 32, borderRadius: 8 }} />
          <nav style={{ width: '100%' }}>
            <div style={{ marginBottom: 8, fontWeight: 600, paddingLeft: 32, fontSize: 16, color: '#fff', background: 'rgba(255,255,255,0.08)', borderRadius: 6, height: 40, display: 'flex', alignItems: 'center' }}>Dashboard</div>
            <div style={{ marginBottom: 8 }}><a href="/assets" style={{ color: '#fff', textDecoration: 'none', paddingLeft: 32, display: 'block', height: 40, lineHeight: '40px', borderRadius: 6, fontSize: 15 }}>View Assets</a></div>
            <div style={{ marginBottom: 8 }}><a href="/calendar" style={{ color: '#fff', textDecoration: 'none', paddingLeft: 32, display: 'block', height: 40, lineHeight: '40px', borderRadius: 6, fontSize: 15 }}>Calendar</a></div>
            <div style={{ marginBottom: 8 }}><a href="#" style={{ color: '#fff', textDecoration: 'none', paddingLeft: 32, display: 'block', height: 40, lineHeight: '40px', borderRadius: 6, fontSize: 15 }}>Take Action</a></div>
            <div style={{ marginBottom: 8 }}>
              <Link href="/history" passHref legacyBehavior>
                <a style={{ color: '#fff', textDecoration: 'none', paddingLeft: 32, display: 'block', height: 40, lineHeight: '40px', borderRadius: 6, fontSize: 15 }}>History</a>
              </Link>
            </div>
            <div style={{ marginBottom: 8 }}><a href="#" style={{ color: '#fff', textDecoration: 'none', paddingLeft: 32, display: 'block', height: 40, lineHeight: '40px', borderRadius: 6, fontSize: 15 }}>Settings</a></div>
          </nav>
          <div style={{ position: 'absolute', bottom: 32, left: 0, width: '100%', display: 'flex', justifyContent: 'center' }}>
            <button onClick={handleLogout} style={{ background: '#fff', color: '#0a3576', border: 'none', borderRadius: 6, padding: '10px 0', fontWeight: 600, width: '80%', fontSize: 15, boxShadow: '0 1px 4px rgba(0,0,0,0.07)', cursor: 'pointer' }}>Logout</button>
          </div>
        </aside>
        <main style={{ flex: 1, background: '#fff', borderRadius: 16, margin: 32, marginLeft: 0, padding: 32, boxShadow: '0 2px 16px rgba(0,0,0,0.07)' }}>
          <h2 style={{ textAlign: 'center', fontWeight: 700, fontSize: 22, marginBottom: 24, letterSpacing: 0.2 }}>Dashboard</h2>
          <div style={{ display: 'flex', gap: 24, marginBottom: 32 }}>
            <div style={{ background: '#f8fbff', padding: 24, borderRadius: 12, flex: 1, boxShadow: '0 1px 4px rgba(0,0,0,0.04)', border: '1px solid #e3e8ee' }}>
              <div style={{ fontSize: 15, color: '#1976d2', fontWeight: 500, marginBottom: 8 }}><span style={{ marginRight: 6 }}>🗂️</span> Total Assets</div>
              <div style={{ fontSize: 32, fontWeight: 700, color: '#222' }}>126</div>
              <div style={{ color: '#12b76a', fontWeight: 600, fontSize: 15, marginTop: 4 }}>+12%</div>
            </div>
            <div style={{ background: '#f8fbff', padding: 24, borderRadius: 12, flex: 1, boxShadow: '0 1px 4px rgba(0,0,0,0.04)', border: '1px solid #e3e8ee' }}>
              <div style={{ fontSize: 15, color: '#12b76a', fontWeight: 500, marginBottom: 8 }}><span style={{ marginRight: 6 }}>✅</span> Active Assets</div>
              <div style={{ fontSize: 32, fontWeight: 700, color: '#222' }}>118</div>
              <div style={{ color: '#12b76a', fontWeight: 600, fontSize: 15, marginTop: 4 }}>+5%</div>
            </div>
            <div style={{ background: '#fffbe6', padding: 24, borderRadius: 12, flex: 1, boxShadow: '0 1px 4px rgba(0,0,0,0.04)', border: '1px solid #e3e8ee' }}>
              <div style={{ fontSize: 15, color: '#f79009', fontWeight: 500, marginBottom: 8 }}><span style={{ marginRight: 6 }}>⚠️</span> Maintenance Due</div>
              <div style={{ fontSize: 32, fontWeight: 700, color: '#222' }}>8</div>
              <div style={{ color: '#f79009', fontWeight: 600, fontSize: 15, marginTop: 4 }}>-2%</div>
            </div>
            <div style={{ background: '#f8f6ff', padding: 24, borderRadius: 12, flex: 1, boxShadow: '0 1px 4px rgba(0,0,0,0.04)', border: '1px solid #e3e8ee' }}>
              <div style={{ fontSize: 15, color: '#9b51e0', fontWeight: 500, marginBottom: 8 }}><span style={{ marginRight: 6 }}>📈</span> Total Value</div>
              <div style={{ fontSize: 32, fontWeight: 700, color: '#222' }}>$45.8K</div>
              <div style={{ color: '#9b51e0', fontWeight: 600, fontSize: 15, marginTop: 4 }}>+8%</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 24 }}>
            <div style={{ flex: 2, background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.04)', border: '1px solid #e3e8ee' }}>
              <h4 style={{ fontWeight: 600, fontSize: 16, marginBottom: 16, color: '#222' }}>Assets by Category</h4>
              <img src="https://i.imgur.com/BarChartPlaceholder.png" alt="Bar Chart" style={{ width: '100%', height: 180, borderRadius: 8, background: '#f5f7fa' }} />
            </div>
            <div style={{ flex: 1, background: '#fff', borderRadius: 12, padding: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.04)', border: '1px solid #e3e8ee' }}>
              <h4 style={{ fontWeight: 600, fontSize: 16, marginBottom: 16, color: '#222' }}>Assets by Department</h4>
              <img src="https://i.imgur.com/PieChartPlaceholder.png" alt="Pie Chart" style={{ width: '100%', height: 180, borderRadius: 8, background: '#f5f7fa' }} />
            </div>
          </div>
          <div style={{ marginTop: 32 }}>
            <h4 style={{ fontWeight: 600, fontSize: 16, marginBottom: 16, color: '#222' }}>Recent Activity</h4>
            <div style={{ background: '#fff', borderRadius: 12, padding: 0, boxShadow: '0 1px 4px rgba(0,0,0,0.04)', border: '1px solid #e3e8ee' }}>
              <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #e3e8ee', padding: '18px 24px', fontSize: 15 }}>
                <span>Asset #10 1 registered</span>
                <span style={{ marginLeft: 'auto', color: '#12b76a', background: '#e6f9f0', borderRadius: 6, padding: '2px 12px', fontWeight: 600, fontSize: 13 }}>Completed</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #e3e8ee', padding: '18px 24px', fontSize: 15 }}>
                <span>Asset #10 2 registered</span>
                <span style={{ marginLeft: 'auto', color: '#f04438', background: '#fde7e7', borderRadius: 6, padding: '2px 12px', fontWeight: 600, fontSize: 13 }}>Declined</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #e3e8ee', padding: '18px 24px', fontSize: 15 }}>
                <span>Asset #10 3 registered</span>
                <span style={{ marginLeft: 'auto', color: '#f79009', background: '#fffbe6', borderRadius: 6, padding: '2px 12px', fontWeight: 600, fontSize: 13 }}>Pending</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '18px 24px', fontSize: 15 }}>
                <span>Asset #10 4 registered</span>
                <span style={{ marginLeft: 'auto', color: '#12b76a', background: '#e6f9f0', borderRadius: 6, padding: '2px 12px', fontWeight: 600, fontSize: 13 }}>Completed</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
