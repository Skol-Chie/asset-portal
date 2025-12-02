import React from 'react';
import Head from 'next/head';

export default function Action() {
  return (
    <>
      <Head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <style>{`
          body { font-family: 'Inter', sans-serif; }
          .action-root { background: #f5f7fa !important; }
          .action-sidebar {
            width: 240px;
            background: #0a3576;
            color: #fff;
            padding: 32px 0 0 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            position: relative;
            min-height: 100vh;
          }
          .action-sidebar nav { width: 100%; }
          .action-sidebar nav a {
            color: #fff;
            text-decoration: none;
            padding-left: 32px;
            display: block;
            height: 40px;
            line-height: 40px;
            border-radius: 6px;
            font-size: 15px;
            margin-bottom: 8px;
          }
          .action-sidebar nav a[href="/action"] {
            background: rgba(255,255,255,0.12);
            font-weight: 600;
          }
          .action-sidebar nav a:hover {
            background: rgba(255,255,255,0.18);
          }
          .action-sidebar .logout-btn {
            background: #fff;
            color: #0a3576;
            border: none;
            border-radius: 6px;
            padding: 10px 0;
            font-weight: 600;
            width: 80%;
            font-size: 15px;
            box-shadow: 0 1px 4px rgba(0,0,0,0.07);
            cursor: pointer;
            position: absolute;
            bottom: 32px;
            left: 0;
            display: flex;
            justify-content: center;
          }
          .action-main {
            flex: 1;
            background: #fff;
            border-radius: 16px;
            margin: 32px;
            margin-left: 0;
            padding: 32px;
            box-shadow: 0 2px 16px rgba(0,0,0,0.07);
          }
          .action-title {
            text-align: center;
            font-weight: 700;
            font-size: 22px;
            margin-bottom: 24px;
            letter-spacing: 0.2px;
          }
          .action-cards {
            display: flex;
            gap: 24px;
            margin-bottom: 32px;
          }
          .action-card {
            flex: 1;
            background: #fff;
            border-radius: 12px;
            padding: 18px 24px;
            box-shadow: 0 1px 4px rgba(0,0,0,0.04);
            border: 1px solid #e3e8ee;
            display: flex;
            flex-direction: column;
            gap: 4px;
          }
          .action-card.register { border-top: 3px solid #1976d2; }
          .action-card.modify { border-top: 3px solid #12b76a; }
          .action-card.delete { border-top: 3px solid #f04438; }
          .action-card-title { font-weight: 700; font-size: 17px; margin-bottom: 2px; }
          .action-card-desc { font-size: 13px; color: #888; }
          .action-form {
            background: #f5f7fa;
            border-radius: 12px;
            padding: 24px;
            margin-bottom: 32px;
            box-shadow: 0 1px 4px rgba(0,0,0,0.04);
            border: 1px solid #e3e8ee;
          }
          .action-form-row {
            display: flex;
            gap: 24px;
            margin-bottom: 18px;
          }
          .action-form-row input, .action-form-row select {
            flex: 1;
            padding: 10px;
            border-radius: 6px;
            border: 1px solid #d3d3d3;
            font-size: 15px;
            background: #fff;
          }
          .action-form textarea {
            width: 100%;
            min-height: 60px;
            padding: 10px;
            border-radius: 6px;
            border: 1px solid #d3d3d3;
            font-size: 15px;
            background: #fff;
            margin-bottom: 18px;
          }
          .action-form-btns {
            display: flex;
            gap: 16px;
            margin-top: 8px;
          }
          .action-form-btns button {
            padding: 10px 24px;
            border-radius: 6px;
            border: none;
            font-weight: 600;
            font-size: 15px;
            cursor: pointer;
          }
          .action-form-btns .add-btn {
            background: #1976d2;
            color: #fff;
          }
          .action-form-btns .cancel-btn {
            background: #eee;
            color: #222;
          }
          .action-recent {
            background: #fff;
            border-radius: 12px;
            padding: 24px;
            box-shadow: 0 1px 4px rgba(0,0,0,0.04);
            border: 1px solid #e3e8ee;
          }
          .action-recent-title {
            font-weight: 600;
            font-size: 16px;
            margin-bottom: 16px;
            color: #222;
          }
          .action-recent-list {
            margin: 0;
            padding: 0;
            list-style: none;
          }
          .action-recent-item {
            display: flex;
            align-items: center;
            border-bottom: 1px solid #e3e8ee;
            padding: 14px 0;
            font-size: 15px;
          }
          .action-recent-item:last-child {
            border-bottom: none;
          }
          .action-recent-status {
            margin-left: auto;
            color: #12b76a;
            background: #e6f9f0;
            border-radius: 6px;
            padding: 2px 12px;
            font-weight: 600;
            font-size: 13px;
          }
          .action-recent-time {
            margin-left: 16px;
            color: #888;
            font-size: 13px;
          }
        `}</style>
      </Head>
      <div className="action-root" style={{ display: 'flex', height: '100vh', background: '#f5f7fa' }}>
        <aside className="action-sidebar">
          <nav>
            <a href="/dashboard">Dashboard</a>
            <a href="/assets">View Assets</a>
            <a href="/calendar">Calendar</a>
            <a href="/action">Take Action</a>
            <a href="#">History</a>
            <a href="#">Settings</a>
          </nav>
          <button className="logout-btn">Logout</button>
        </aside>
        <main className="action-main">
          <h2 className="action-title">Take Action</h2>
          <div className="action-cards">
            <div className="action-card register">
              <div className="action-card-title">Register</div>
              <div className="action-card-desc">Add new assets to the inventory</div>
            </div>
            <div className="action-card modify">
              <div className="action-card-title">Modify</div>
              <div className="action-card-desc">Update existing asset information</div>
            </div>
            <div className="action-card delete">
              <div className="action-card-title">Delete</div>
              <div className="action-card-desc">Remove assets from inventory</div>
            </div>
          </div>
          <div className="action-form">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <div style={{ fontWeight: 600, fontSize: 17 }}>Add New Asset</div>
              <button style={{ background: 'none', border: 'none', fontSize: 22, color: '#888', cursor: 'pointer' }}>×</button>
            </div>
            <div className="action-form-row">
              <input type="text" placeholder="e.g., Dell Desktop Computer" />
              <input type="text" placeholder="e.g., 1200" />
            </div>
            <div className="action-form-row">
              <input type="text" placeholder="e.g., SN-2024-001" />
              <select>
                <option>Select Department</option>
                <option>IT</option>
                <option>Facilities</option>
                <option>Academic</option>
                <option>Admin</option>
              </select>
            </div>
            <div className="action-form-row">
              <select>
                <option>Select Category</option>
                <option>Furniture</option>
                <option>Electronics</option>
                <option>Equipment</option>
                <option>Other</option>
              </select>
            </div>
            <textarea placeholder="Description" />
            <div className="action-form-btns">
              <button className="add-btn">+ Add Asset</button>
              <button className="cancel-btn">Cancel</button>
            </div>
          </div>
          <div className="action-recent">
            <div className="action-recent-title">Recent Actions</div>
            <ul className="action-recent-list">
              <li className="action-recent-item">
                <span>Added Asset</span> <span style={{ fontWeight: 500, marginLeft: 8 }}>HP Printer</span>
                <span className="action-recent-time">2 hours ago</span>
                <span className="action-recent-status">Success</span>
              </li>
              <li className="action-recent-item">
                <span>Updated Asset</span> <span style={{ fontWeight: 500, marginLeft: 8 }}>Dell Desktop</span>
                <span className="action-recent-time">4 hours ago</span>
                <span className="action-recent-status">Success</span>
              </li>
              <li className="action-recent-item">
                <span>Deleted Asset</span> <span style={{ fontWeight: 500, marginLeft: 8 }}>Old Monitor</span>
                <span className="action-recent-time">1 day ago</span>
                <span className="action-recent-status">Success</span>
              </li>
              <li className="action-recent-item">
                <span>Added Asset</span> <span style={{ fontWeight: 500, marginLeft: 8 }}>Conference Table</span>
                <span className="action-recent-time">2 days ago</span>
                <span className="action-recent-status">Success</span>
              </li>
            </ul>
          </div>
        </main>
      </div>
    </>
  );
}
