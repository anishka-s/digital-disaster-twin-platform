import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface HistoricalData {
  date: string;
  rainfall: number;
  soilMoisture: number;
  riskScore: number;
}

interface HistoricalChartProps {
  data: HistoricalData[];
}

export function HistoricalChart({ data }: HistoricalChartProps) {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#6b7280" />
        <YAxis tick={{ fontSize: 12 }} stroke="#6b7280" />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.95)', 
            borderRadius: '8px',
            border: '1px solid #e5e7eb'
          }} 
        />
        <Legend />
        <Line 
          key="rainfall-line"
          type="monotone" 
          dataKey="rainfall" 
          stroke="#3b82f6" 
          strokeWidth={2}
          name="Rainfall (mm)"
        />
        <Line 
          key="soil-moisture-line"
          type="monotone" 
          dataKey="soilMoisture" 
          stroke="#10b981" 
          strokeWidth={2}
          name="Soil Moisture (%)"
        />
        <Line 
          key="risk-score-line"
          type="monotone" 
          dataKey="riskScore" 
          stroke="#ef4444" 
          strokeWidth={2}
          name="Risk Score (%)"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}