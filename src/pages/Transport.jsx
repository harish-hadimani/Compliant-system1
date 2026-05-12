import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { featureAPI } from '../api';

const sampleRoutes = [
  { routeName: 'North Campus Loop', vehicleNumber: 'TN-01-AB-1234', pickupPoints: ['Main Gate', 'Library', 'Hostel 5'], departureTime: '07:00 AM', arrivalTime: '08:15 AM', status: 'On time' },
  { routeName: 'Downtown Express', vehicleNumber: 'TN-01-CD-5678', pickupPoints: ['City Junction', 'Mall Stop', 'College Gate'], departureTime: '08:30 AM', arrivalTime: '09:45 AM', status: 'Delayed' },
];

export default function Transport() {
  const [routes, setRoutes] = useState(sampleRoutes);
  const navigate = useNavigate();

  useEffect(() => {
    featureAPI.getTransport().then((response) => setRoutes(response.data)).catch(() => setRoutes(sampleRoutes));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/95 p-6 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Transport</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Bus Routes & Timings</h1>
            <p className="mt-3 max-w-2xl text-slate-400 sm:text-lg">Find shuttle routes and departure times for campus transport.</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="rounded-3xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-500/10"
          >
            Back to Dashboard
          </button>
        </div>

        {routes.length ? (
          <div className="grid gap-6 lg:grid-cols-2">
            {routes.map((route, index) => (
              <div key={`${route.routeName}-${index}`} className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl transition hover:-translate-y-1">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-semibold text-white">{route.routeName}</h2>
                    <p className="mt-2 text-sm text-slate-400">Vehicle: {route.vehicleNumber}</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-2 text-xs uppercase tracking-[0.16em] text-emerald-200">{route.status}</span>
                </div>
                <div className="mt-6 space-y-3 text-slate-300">
                  <p><span className="font-semibold text-white">Departure:</span> {route.departureTime}</p>
                  <p><span className="font-semibold text-white">Arrival:</span> {route.arrivalTime}</p>
                  <p><span className="font-semibold text-white">Pickups:</span> {route.pickupPoints.join(' • ')}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 text-center text-slate-400">No transport routes available currently.</div>
        )}
      </div>
    </div>
  );
}
