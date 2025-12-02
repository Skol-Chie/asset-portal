import React from 'react';
import Head from 'next/head';
import { Calendar as BigCalendar, dateFnsLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import enUS from 'date-fns/locale/en-US';

const locales = { 'en-US': enUS };
const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const events = [
  {
    title: 'Projector Maintenance',
    start: new Date(2024, 0, 5),
    end: new Date(2024, 0, 5),
    allDay: true,
  },
  {
    title: 'Server Check',
    start: new Date(2024, 0, 12),
    end: new Date(2024, 0, 12),
    allDay: true,
  },
  {
    title: 'Printer Service',
    start: new Date(2024, 0, 12),
    end: new Date(2024, 0, 12),
    allDay: true,
  },
  {
    title: 'Asset Audit',
    start: new Date(2024, 0, 18),
    end: new Date(2024, 0, 18),
    allDay: true,
  },
  {
    title: 'Monthly Review',
    start: new Date(2024, 0, 25),
    end: new Date(2024, 0, 25),
    allDay: true,
  },
];

export default function Calendar() {
  return (
    <>
      <Head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <style>{`
          body { font-family: 'Inter', sans-serif; }
          .rbc-calendar {
            border-radius: 12px;
            box-shadow: 0 1px 4px rgba(0,0,0,0.04);
            border: 1px solid #e3e8ee;
            background: #fff;
            padding: 8px;
          }
          .rbc-month-row {
            min-height: 60px;
          }
          .rbc-date-cell {
            border-radius: 8px;
            background: #f5f7fa;
            padding: 2px;
          }
          .rbc-event {
            background: #1976d2 !important;
            color: #fff !important;
            border-radius: 6px !important;
            font-weight: 600;
            font-size: 13px;
            box-shadow: 0 1px 4px rgba(25,118,210,0.12);
            border: none !important;
            padding: 2px 8px !important;
          }
          .rbc-today {
            background: #e6f0fa !important;
          }
          .rbc-header {
            font-weight: 600;
            font-size: 15px;
            background: #fff;
            border-bottom: 1px solid #e3e8ee;
          }
          .calendar-root { background: #f5f7fa !important; }
          .calendar-sidebar {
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
          .calendar-sidebar img { width: 120px; margin-bottom: 32px; border-radius: 8px; }
          .calendar-sidebar nav { width: 100%; }
          .calendar-sidebar nav a {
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
          .calendar-sidebar nav a[href="/calendar"] {
            background: rgba(255,255,255,0.12);
            font-weight: 600;
          }
          .calendar-sidebar nav a:hover {
            background: rgba(255,255,255,0.18);
          }
          .calendar-sidebar .logout-btn {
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
          .calendar-main {
            flex: 1;
            background: #fff;
            border-radius: 16px;
            margin: 32px;
            margin-left: 0;
            padding: 32px;
            box-shadow: 0 2px 16px rgba(0,0,0,0.07);
          }
          .calendar-title {
            text-align: center;
            font-weight: 700;
            font-size: 22px;
            margin-bottom: 24px;
            letter-spacing: 0.2px;
          }
          .calendar-charts {
            display: flex;
            gap: 24px;
          }
          .calendar-grid {
            flex: 2;
            background: #fff;
            border-radius: 12px;
            padding: 24px;
            box-shadow: 0 1px 4px rgba(0,0,0,0.04);
            border: 1px solid #e3e8ee;
          }
          .calendar-events {
            flex: 1;
            background: #fff;
            border-radius: 12px;
            padding: 24px;
            box-shadow: 0 1px 4px rgba(0,0,0,0.04);
            border: 1px solid #e3e8ee;
          }
          .event-pill {
            color: #1976d2;
            background: #e6f0fa;
            border-radius: 6px;
            padding: 2px 12px;
            font-weight: 600;
            font-size: 13px;
            margin-left: 8px;
            display: inline-block;
          }
          .event-date {
            color: #222;
            font-size: 13px;
            margin-left: 8px;
          }
          @media (max-width: 900px) {
            .calendar-root {
              flex-direction: column !important;
              height: auto !important;
            }
            .calendar-sidebar {
              width: 100vw !important;
              min-width: 0 !important;
              position: static !important;
              padding: 16px 0 0 0 !important;
              align-items: flex-start !important;
            }
            .calendar-main {
              margin: 16px !important;
              padding: 16px !important;
            }
            .calendar-charts {
              flex-direction: column !important;
              gap: 16px !important;
            }
          }
        `}</style>
      </Head>
      <div className="calendar-root" style={{ display: 'flex', height: '100vh', background: '#f5f7fa' }}>
        <aside className="calendar-sidebar">
          <img src="/anchor-university.jpg" alt="Logo" />
          <nav>
            <a href="/dashboard">Dashboard</a>
            <a href="/assets">View Assets</a>
            <a href="/calendar">Calendar</a>
            <a href="#">Take Action</a>
            <a href="#">History</a>
            <a href="#">Settings</a>
          </nav>
          <button className="logout-btn">Logout</button>
        </aside>
        <main className="calendar-main">
          <h2 className="calendar-title">Calendar</h2>
          <div className="calendar-charts">
            <div className="calendar-grid">
              <BigCalendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                style={{ height: 420, background: '#fff', borderRadius: 12, fontFamily: 'Inter, sans-serif', fontSize: 15 }}
                views={['month']}
                popup
              />
            </div>
            <div className="calendar-events">
              <h4 style={{ fontWeight: 600, fontSize: 16, marginBottom: 16, color: '#222' }}>Upcoming Events</h4>
              <div style={{ marginBottom: 18 }}>
                <span style={{ fontWeight: 500 }}>Projector Maintenance</span>
                <span className="event-date">Jan 5</span>
                <span className="event-pill">Maintenance</span>
              </div>
              <div style={{ marginBottom: 18 }}>
                <span style={{ fontWeight: 500 }}>Server Check</span>
                <span className="event-date">Jan 12</span>
                <span className="event-pill">Maintenance</span>
              </div>
              <div style={{ marginBottom: 18 }}>
                <span style={{ fontWeight: 500 }}>Printer Service</span>
                <span className="event-date">Jan 12</span>
                <span className="event-pill">Service</span>
              </div>
              <div style={{ marginBottom: 18 }}>
                <span style={{ fontWeight: 500 }}>Asset Audit</span>
                <span className="event-date">Jan 18</span>
                <span className="event-pill">Audit</span>
              </div>
              <div style={{ marginBottom: 0 }}>
                <span style={{ fontWeight: 500 }}>Monthly Review</span>
                <span className="event-date">Jan 25</span>
                <span className="event-pill">Review</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
