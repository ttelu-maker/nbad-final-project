import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Navbar from '../components/NavBar';

const Summary = () => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      try {
        const response = await axios.get('https://localhost:3000/chart-data-1', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setChartData(response.data);
      } catch (error) {
        console.error('Error fetching chart data', error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="page-container">
      <Navbar />
      <div className="content">
        <h1>Global Clean Energy Investment Growth</h1>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="investment" fill="#8884d8" name="Investment (Billions USD)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="chart-description">
          This chart illustrates the projected growth in global clean energy investment from 2020 to 2025.
          The data highlights a steady increase, surpassing $2 trillion by 2025, driven by policy support and cost reductions in renewable technologies.
        </p>
      </div>
    </div>
  );
};

export default Summary;
