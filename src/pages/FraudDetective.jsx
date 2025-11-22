import React, { useState } from 'react';
import { ArrowLeft, Upload, FileText, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';

function FraudDetective() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFile = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      // 1. Connect to Backend
      const response = await fetch("http://127.0.0.1:8000/api/fraud/scan", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      
      // 2. Set Result directly from Backend
      setResult({
        verified: data.status === 'verified',
        score: data.score,
        confidence: (100 - data.score).toFixed(1),
        fileName: selectedFile.name,
        extractedData: {
          vendor: data.merchant,
          amount: data.amount,
          date: data.date,
          gstin: data.gstin,
        },
        flags: data.flags || []
      });

    } catch (err) {
      console.error("Connection Failed:", err);
      alert("Server Error! Check if Python backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a1628] pt-20 px-6 text-white">
      <div className="max-w-4xl mx-auto">
        
        <button onClick={() => window.history.back()} className="text-blue-400 mb-6 flex items-center gap-2">
          <ArrowLeft size={20}/> Back to Dashboard
        </button>

        <h1 className="text-4xl font-bold mb-2 text-white">🕵️‍♂️ Real-Time Fraud Detective</h1>
        <p className="text-gray-400 mb-8">Direct Gemini AI Analysis (No Filters)</p>

        {/* Upload Box */}
        <div className="bg-white/5 border-2 border-dashed border-gray-600 rounded-2xl p-12 text-center mb-8 hover:border-blue-500 transition-colors">
          <input type="file" id="upload" className="hidden" onChange={handleFile} accept="image/*" />
          
          {!loading ? (
            <label htmlFor="upload" className="cursor-pointer flex flex-col items-center">
              <Upload size={48} className="text-blue-400 mb-4" />
              <p className="text-xl font-semibold">Click to Upload Bill</p>
              <p className="text-sm text-gray-400 mt-2">Supports JPG, PNG</p>
            </label>
          ) : (
            <div className="flex flex-col items-center">
              <Loader2 className="animate-spin text-green-400 mb-4" size={48} />
              <p className="text-xl font-semibold animate-pulse">Gemini AI is Reading...</p>
            </div>
          )}
        </div>

        {/* Result Display */}
        {result && (
          <div className={`p-8 rounded-2xl border animate-fade-in-up ${result.verified ? 'bg-green-500/10 border-green-500' : 'bg-red-500/10 border-red-500'}`}>
            <div className="flex justify-between items-center mb-6">
              <h2 className={`text-3xl font-bold flex items-center gap-3 ${result.verified ? 'text-green-400' : 'text-red-400'}`}>
                {result.verified ? <CheckCircle size={32}/> : <AlertTriangle size={32}/>}
                {result.verified ? "VERIFIED BILL" : "FRAUD DETECTED"}
              </h2>
              <div className="text-right">
                <p className="text-xs text-gray-400 uppercase">AI Risk Score</p>
                <p className="text-3xl font-bold">{result.score}/100</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 bg-[#0a1628]/50 p-6 rounded-xl mb-6">
              <div>
                <p className="text-xs text-gray-400 uppercase">Merchant</p>
                <p className="text-lg font-bold text-white">{result.extractedData.vendor}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase">Amount</p>
                <p className="text-lg font-bold text-white">{result.extractedData.amount}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase">Date</p>
                <p className="text-lg font-bold text-white">{result.extractedData.date}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase">GSTIN</p>
                <p className="text-lg font-bold text-white">{result.extractedData.gstin}</p>
              </div>
            </div>

            {/* Flags */}
            {result.flags.length > 0 && (
              <div className="bg-white/5 p-4 rounded-lg">
                <h3 className="text-sm font-bold text-gray-400 mb-2 uppercase">AI Observations:</h3>
                <ul className="list-disc list-inside text-gray-300">
                  {result.flags.map((flag, i) => <li key={i}>{flag}</li>)}
                </ul>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

export default FraudDetective;