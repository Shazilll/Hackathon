import React, { useState } from 'react';
import { Stethoscope, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import API from '../../services/api';

const Diagnosis = () => {
  const [loading, setLoading] = useState(false);
  const [diagnosisData, setDiagnosisData] = useState({
    symptoms: '',
    age: '',
    gender: 'Male',
    history: ''
  });
  const [aiResponse, setAiResponse] = useState(null);

  const handleInputChange = (e) => {
    setDiagnosisData({ ...diagnosisData, [e.target.name]: e.target.value });
  };

  const getAIDiagnosis = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Connects to the Backend AI endpoint [cite: 65]
      const { data } = await API.post('/ai/diagnose', diagnosisData);
      setAiResponse(data);
    } catch (error) {
      console.error("AI API Error:", error);
      // Mandatory Graceful Fallback 
      setAiResponse({
        conditions: "Manual Diagnosis Required",
        riskLevel: "High (Due to system connectivity)",
        tests: "Standard Blood Count, Physical Exam",
        note: "AI analysis is temporarily unavailable. Please proceed with clinical judgment."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center">
          <Stethoscope className="mr-2 text-blue-600" /> 
          Smart Symptom Checker
        </h1>
        <p className="text-gray-500 text-sm">Input symptoms for AI-powered diagnostic support[cite: 37].</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form [cite: 112-116] */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <form onSubmit={getAIDiagnosis} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Symptoms [cite: 113]</label>
              <textarea
                name="symptoms"
                required
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-32"
                placeholder="e.g., Persistent dry cough, fever for 3 days, chest pain..."
                onChange={handleInputChange}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Age [cite: 114]</label>
                <input
                  type="number"
                  name="age"
                  required
                  className="w-full p-2 border rounded-lg"
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender [cite: 115]</label>
                <select name="gender" className="w-full p-2 border rounded-lg" onChange={handleInputChange}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Patient History [cite: 116]</label>
              <input
                type="text"
                name="history"
                className="w-full p-2 border rounded-lg"
                placeholder="e.g., Diabetic, Hypertensive"
                onChange={handleInputChange}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-blue-300"
            >
              {loading ? "Analyzing Symptoms..." : "Get AI Suggestion"}
            </button>
          </form>
        </div>

        {/* AI Response View [cite: 117-120] */}
        <div className="space-y-4">
          {!aiResponse ? (
            <div className="h-full border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center p-10 text-center text-gray-400">
              <Info size={48} className="mb-2 opacity-20" />
              <p>Enter patient data and click "Analyze" to see AI suggestions.</p>
            </div>
          ) : (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-blue-100 animate-in fade-in slide-in-from-bottom-4">
              <h3 className="text-lg font-bold text-blue-800 mb-4 flex items-center">
                <CheckCircle className="mr-2" size={20} /> AI Analysis Result
              </h3>
              
              <div className="space-y-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <span className="text-xs font-bold text-blue-600 uppercase">Possible Conditions [cite: 118]</span>
                  <p className="text-gray-800 font-medium">{aiResponse.conditions}</p>
                </div>

                <div className={`p-3 rounded-lg ${aiResponse.riskLevel.toLowerCase().includes('high') ? 'bg-red-50' : 'bg-yellow-50'}`}>
                  <span className={`text-xs font-bold uppercase ${aiResponse.riskLevel.toLowerCase().includes('high') ? 'text-red-600' : 'text-yellow-600'}`}>
                    Risk Level [cite: 119]
                  </span>
                  <div className="flex items-center mt-1">
                    <AlertTriangle className="mr-2" size={16} />
                    <p className="font-bold">{aiResponse.riskLevel}</p>
                  </div>
                </div>

                <div className="p-3 bg-green-50 rounded-lg">
                  <span className="text-xs font-bold text-green-600 uppercase">Suggested Tests [cite: 120]</span>
                  <p className="text-gray-800">{aiResponse.tests}</p>
                </div>

                {aiResponse.note && (
                  <p className="text-xs text-gray-400 italic mt-4 border-t pt-2">
                    Note: {aiResponse.note}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Diagnosis;