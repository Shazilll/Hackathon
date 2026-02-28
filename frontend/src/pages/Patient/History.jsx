import React, { useEffect, useState } from 'react';
import { Clock, FileText, Calendar, Download, Activity } from 'lucide-react';
import API from '../../services/api';
import PrescriptionDownloader from '../../components/PrescriptionDownloader';

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        // Fetches appointment, diagnosis, and prescription history [cite: 104-106]
        const { data } = await API.get('/patient/history');
        setHistory(data);
      } catch (err) {
        console.error("Failed to fetch history");
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) return <div className="p-10 text-center">Loading your medical timeline...</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center">
          <HistoryIcon className="mr-2 text-blue-600" /> 
          Medical History Timeline
        </h1>
        <p className="text-gray-500 text-sm">A complete record of your clinic visits and treatments[cite: 103].</p>
      </div>

      <div className="relative border-l-2 border-blue-100 ml-4 md:ml-6 space-y-8 pb-10">
        {history.length === 0 ? (
          <p className="ml-8 text-gray-400 italic">No medical records found yet.</p>
        ) : (
          history.map((item, index) => (
            <div key={item._id} className="relative ml-8">
              {/* Timeline Dot with Timestamp Tracking  */}
              <div className="absolute -left-12 mt-1.5 h-8 w-8 rounded-full bg-blue-600 border-4 border-white flex items-center justify-center text-white shadow-sm">
                <Clock size={14} />
              </div>

              {/* History Card [cite: 103] */}
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <span className="text-sm font-bold text-blue-600 uppercase tracking-wide">
                    {new Date(item.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} 
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full font-semibold mt-2 md:mt-0 ${
                    item.type === 'Prescription' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'
                  }`}>
                    {item.type}
                  </span>
                </div>

                <div className="space-y-3">
                  {/* Diagnosis History [cite: 105] */}
                  {item.diagnosis && (
                    <div className="flex items-start">
                      <Activity className="text-gray-400 mr-2 mt-1" size={18} />
                      <div>
                        <p className="text-xs text-gray-400 uppercase font-bold">Diagnosis</p>
                        <p className="text-gray-800 font-medium">{item.diagnosis}</p>
                      </div>
                    </div>
                  )}

                  {/* Prescription History [cite: 106] */}
                  {item.medicines && (
                    <div className="flex items-start">
                      <FileText className="text-gray-400 mr-2 mt-1" size={18} />
                      <div>
                        <p className="text-xs text-gray-400 uppercase font-bold">Medicines & Dosage [cite: 97, 98]</p>
                        <ul className="list-disc list-inside text-gray-700">
                          {item.medicines.map((med, i) => (
                            <li key={i}>{med}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* AI Explanation Feature [cite: 50, 121] */}
                  {item.aiExplanation && (
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                      <p className="text-xs font-bold text-blue-700 flex items-center">
                        <span className="mr-1">✨</span> AI Explanation for Patient [cite: 123]
                      </p>
                      <p className="text-sm text-gray-700 italic mt-1">{item.aiExplanation}</p>
                    </div>
                  )}

                  {/* PDF Download Button  */}
                  {item.type === 'Prescription' && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <PrescriptionDownloader data={item} /> [cite: 100]
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// Helper Icon Component
const HistoryIcon = ({ className }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M12 7v5l4 2" />
  </svg>
);

export default History;