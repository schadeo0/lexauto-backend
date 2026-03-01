import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const API = process.env.REACT_APP_BACKEND_URL;

export default function Dashboard() {
  const [stats, setStats] = useState({
    mandanten: 0,
    akten: 0,
    belgeler: 0,
    urgent: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [mandantenRes, aktenRes, belgelerRes, urgentRes] = await Promise.all([
        axios.get(`${API}/api/mandanten/count`),
        axios.get(`${API}/api/akten/count`),
        axios.get(`${API}/api/belgeler/count`),
        axios.get(`${API}/api/akten/urgent`)
      ]);

      setStats({
        mandanten: mandantenRes.data.count,
        akten: aktenRes.data.count,
        belgeler: belgelerRes.data.count,
        urgent: urgentRes.data.count
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const chartData = [
    { name: 'Mandanten', value: stats.mandanten },
    { name: 'Akten', value: stats.akten },
    { name: 'Belgeler', value: stats.belgeler },
    { name: 'Urgent', value: stats.urgent }
  ];

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">📊 Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-lg hover:shadow-xl transition">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardTitle>Mandanten</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-4xl font-bold text-blue-600">{stats.mandanten}</p>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-lg hover:shadow-xl transition">
          <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardTitle>Akten</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-4xl font-bold text-green-600">{stats.akten}</p>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-lg hover:shadow-xl transition">
          <CardHeader className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardTitle>Belgeler</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-4xl font-bold text-purple-600">{stats.belgeler}</p>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-lg hover:shadow-xl transition">
          <CardHeader className="bg-gradient-to-r from-red-500 to-red-600 text-white">
            <CardTitle>Urgent</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-4xl font-bold text-red-600">{stats.urgent}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white shadow-lg">
        <CardHeader>
          <CardTitle>Statistics Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
