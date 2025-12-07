import React, { useEffect, useState } from 'react';
import api from '../api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Navbar from '../components/NavBar';

const Reports = () => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/chart-data-2');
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
        <h1>US Energy Storage Capacity (2025)</h1>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="capacity" stroke="#82ca9d" name="Capacity (GW)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="chart-description">
          This chart shows the growth of US energy storage capacity throughout 2025.
          The upward trend reflects the rapid deployment of battery storage systems to support the integration of intermittent renewable energy sources like solar and wind.
        </p>
      </div>
    </div>
  );
};

export default Reports;
