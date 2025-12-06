import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/NavBar';

const Dashboard = () => {
  const [summaryData, setSummaryData] = useState({ summary: '', source: '' });

  useEffect(() => {
    const fetchSummary = async () => {
      const token = localStorage.getItem('token');
      try {
        const response = await axios.get('https://localhost:3000/summary', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSummaryData(response.data);
      } catch (error) {
        console.error('Error fetching summary', error);
      }
    };
    fetchSummary();
  }, []);

  return (
    <div className="page-container">
      <Navbar />
      <div className="content">
        <h1>Dashboard: Clean Energy Innovations</h1>

        <div className="card summary-card">
          <h2>Recent Innovations in Clean Energy</h2>
          <p>
            The clean energy sector has seen remarkable progress in the last six months, driven by urgent climate goals and technological breakthroughs.
            According to the International Energy Agency (IEA), global investment in clean energy technologies is outpacing fossil fuels, with solar PV leading the charge.
          </p>
          <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
            <p><strong>Key Developments:</strong></p>
            <ul style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              <li><strong>Advanced Battery Storage:</strong> New Lithium Iron Phosphate (LFP) and Sodium-ion batteries are revolutionizing grid stability, offering safer and longer-lasting storage solutions.</li>
              <li><strong>Green Hydrogen:</strong> Production costs are plummeting due to more efficient electrolyzers, making it a viable fuel for heavy industry and transport.</li>
              <li><strong>Smart Grids & AI:</strong> Artificial Intelligence is now optimizing energy distribution in real-time, reducing waste and predicting maintenance needs for wind and solar farms.</li>
              <li><strong>Next-Gen Wind Turbines:</strong> Larger, more efficient offshore turbines with sustainable wooden towers are increasing capacity factors significantly.</li>
            </ul>
          </div>
          <p>
            Governments worldwide are accelerating these trends through policy incentives, aiming to triple renewable capacity by 2030.
            This dashboard tracks these critical metrics, focusing on investment growth and storage capacity as primary indicators of this transition.
          </p>
          <a href="https://www.iea.org/reports/world-energy-investment-2024" target="_blank" rel="noopener noreferrer">
            Read the full IEA Report (Source)
          </a>
        </div>

        <div className="card tech-card">
          <h2>Technical Implementation (T99)</h2>
          <p>
            This Single Page Application (SPA) demonstrates a decoupled architecture designed for performance and security.
          </p>
          <ul style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            <li><strong>Frontend:</strong> Built with React and Vite, featuring a responsive Dark Mode design and dynamic Recharts visualizations.</li>
            <li><strong>Backend:</strong> Powered by Python/Flask, serving RESTful APIs protected by JWT Authentication.</li>
            <li><strong>Database:</strong> MySQL (Port 3308) stores user credentials securely using Bcrypt hashing.</li>
            <li><strong>Security:</strong> Full HTTPS implementation with self-signed certificates ensures encrypted data transmission.</li>
            <li><strong>Deployment:</strong> Hosted on a single server instance using Apache HTTP Server (Port 80/443) as a reverse proxy.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
