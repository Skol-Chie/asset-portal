import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';

export default function History() {
  const router = useRouter();
  return (
    <>
      <Head>
        <title>History</title>
        <style>{`
          @media (max-width: 900px) {
            .history-root {
              padding: 8px !important;
            }
            .history-header {
              flex-direction: column !important;
              align-items: flex-start !important;
              gap: 12px !important;
            }
            .history-table {
              font-size: 14px !important;
            }
          }
        `}</style>
      </Head>
      <div className="history-root" style={{ padding: 32, background: '#fff', minHeight: '100vh' }}>
        <div className="history-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <h2 style={{ fontWeight: 700, fontSize: 22, margin: 0, letterSpacing: 0.2 }}>History</h2>
          <button
            onClick={() => router.push('/dashboard')}
            style={{ background: '#1976d2', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 22px', fontWeight: 600, fontSize: 15, cursor: 'pointer', boxShadow: '0 1px 4px rgba(25,118,210,0.08)' }}
          >
            Back to Dashboard
          </button>
        </div>
        <div style={{ background: '#f5f7fa', borderRadius: 12, padding: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.04)', border: '1px solid #e3e8ee' }}>
          {/* Example history entries, replace with real data as needed */}
          <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #e3e8ee', padding: '18px 0', fontSize: 15 }}>
            <span style={{ color: '#1976d2', fontWeight: 600, marginRight: 12 }}>✔️</span>
            <span>Asset Created - Dell Desktop Computer registered in IT department</span>
            <span style={{ marginLeft: 'auto', color: '#12b76a', background: '#e6f9f0', borderRadius: 6, padding: '2px 12px', fontWeight: 600, fontSize: 13 }}>Asset Created</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #e3e8ee', padding: '18px 0', fontSize: 15 }}>
            <span style={{ color: '#1976d2', fontWeight: 600, marginRight: 12 }}>🔄</span>
            <span>Asset Updated - HP Printer Status changed from Active to Maintenance</span>
            <span style={{ marginLeft: 'auto', color: '#1976d2', background: '#e3e8ee', borderRadius: 6, padding: '2px 12px', fontWeight: 600, fontSize: 13 }}>Asset Updated</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #e3e8ee', padding: '18px 0', fontSize: 15 }}>
            <span style={{ color: '#f79009', fontWeight: 600, marginRight: 12 }}>🛠️</span>
            <span>Maintenance Completed - Server Rack maintenance completed successfully</span>
            <span style={{ marginLeft: 'auto', color: '#f79009', background: '#fffbe6', borderRadius: 6, padding: '2px 12px', fontWeight: 600, fontSize: 13 }}>Maintenance Completed</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #e3e8ee', padding: '18px 0', fontSize: 15 }}>
            <span style={{ color: '#f04438', fontWeight: 600, marginRight: 12 }}>❌</span>
            <span>Asset Deleted - Old Monitor retired and removed from inventory</span>
            <span style={{ marginLeft: 'auto', color: '#f04438', background: '#fde7e7', borderRadius: 6, padding: '2px 12px', fontWeight: 600, fontSize: 13 }}>Asset Deleted</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', padding: '18px 0', fontSize: 15 }}>
            <span style={{ color: '#1976d2', fontWeight: 600, marginRight: 12 }}>🔄</span>
            <span>Asset Updated - Conference Table Location changed to Conference Room B</span>
            <span style={{ marginLeft: 'auto', color: '#1976d2', background: '#e3e8ee', borderRadius: 6, padding: '2px 12px', fontWeight: 600, fontSize: 13 }}>Asset Updated</span>
          </div>
        </div>
      </div>
    </>
  );
}
