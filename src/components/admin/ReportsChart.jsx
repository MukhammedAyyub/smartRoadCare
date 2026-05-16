import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import moment from 'moment';

const STATUS_COLORS = {
  reported: '#f59e0b',
  verified: '#3b82f6',
  assigned: '#8b5cf6',
  in_progress: '#06b6d4',
  resolved: '#10b981',
};

const CATEGORY_COLORS = ['#3b82f6', '#ef4444', '#f59e0b', '#10b981', '#8b5cf6', '#06b6d4', '#ec4899'];

export default function ReportsChart({ reports }) {
  const dailyData = useMemo(() => {
    const days = {};
    const last7 = Array.from({ length: 7 }, (_, i) =>
      moment().subtract(6 - i, 'days').format('MMM DD')
    );
    last7.forEach(d => { days[d] = 0; });
    reports.forEach(r => {
      const day = moment(r.created_date).format('MMM DD');
      if (days[day] !== undefined) days[day]++;
    });
    return Object.entries(days).map(([name, count]) => ({ name, count }));
  }, [reports]);

  const categoryData = useMemo(() => {
    const cats = {};
    reports.forEach(r => {
      cats[r.category] = (cats[r.category] || 0) + 1;
    });
    return Object.entries(cats).map(([name, value]) => ({ name: name.replace(/_/g, ' '), value }));
  }, [reports]);

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">Reports (Last 7 Days)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={dailyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94a3b8" />
            <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" />
            <Tooltip />
            <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">By Category</h3>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={categoryData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name }) => name}>
              {categoryData.map((_, i) => (
                <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}