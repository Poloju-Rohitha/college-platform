"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, AlertCircle, ArrowRight, Star, IndianRupee } from "lucide-react";

type College = {
  id: number;
  name: string;
  location: string;
  fees: number;
  rating: number;
  placementPct: number;
  examRequired: string;
};

export default function Predictor() {
  const [exam, setExam] = useState("JEE Main");
  const [rank, setRank] = useState("");
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasPredicted, setHasPredicted] = useState(false);

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rank) return;
    
    setLoading(true);
    setHasPredicted(true);
    
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ exam, rank: parseInt(rank) }),
      });
      
      if (!res.ok) throw new Error("Prediction failed");
      const data = await res.json();
      setColleges(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-4 flex justify-center items-center gap-3">
          <Calculator className="w-8 h-8 text-indigo-600" /> College Predictor
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Enter your entrance exam rank to discover which colleges you are eligible for based on previous year cutoffs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Form */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-24">
            <h2 className="font-semibold text-lg mb-6 text-slate-900">Your Details</h2>
            
            <form onSubmit={handlePredict} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Select Exam</label>
                <select 
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all appearance-none"
                  value={exam}
                  onChange={(e) => setExam(e.target.value)}
                >
                  <option value="JEE Main">JEE Main</option>
                  <option value="JEE Advanced">JEE Advanced</option>
                  <option value="BITSAT">BITSAT</option>
                  <option value="VITEEE">VITEEE</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Estimated Rank</label>
                <input 
                  type="number" 
                  placeholder="e.g., 5000"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  value={rank}
                  onChange={(e) => setRank(e.target.value)}
                  required
                  min="1"
                />
              </div>

              <button 
                type="submit" 
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-sm transition-colors flex justify-center items-center gap-2"
                disabled={loading}
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <>Predict My Colleges <ArrowRight className="w-4 h-4" /></>
                )}
              </button>
            </form>
            
            <div className="mt-6 p-4 bg-amber-50 rounded-xl flex gap-3 text-sm text-amber-800 border border-amber-100">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
              <p>Predictions are based on historical mock data. Actual cutoffs may vary year by year.</p>
            </div>
          </div>
        </div>

        {/* Results Area */}
        <div className="lg:col-span-2">
          {!hasPredicted ? (
            <div className="h-full min-h-[400px] border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-500 bg-white">
              <Calculator className="w-12 h-12 text-slate-300 mb-4" />
              <p className="text-lg font-medium text-slate-600 mb-2">Awaiting Details</p>
              <p className="text-sm">Enter your rank and exam to see your predicted colleges</p>
            </div>
          ) : loading ? (
            <div className="h-full min-h-[400px] rounded-2xl flex flex-col items-center justify-center bg-white border border-slate-200 shadow-sm">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
              <p className="font-medium text-slate-600">Analyzing cutoffs...</p>
            </div>
          ) : colleges.length === 0 ? (
            <div className="h-full min-h-[400px] border border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-500 bg-white shadow-sm p-8 text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <AlertCircle className="w-8 h-8 text-slate-400" />
              </div>
              <p className="text-xl font-bold text-slate-900 mb-2">No Matches Found</p>
              <p className="max-w-md">Based on the {exam} rank of {rank}, we couldn't find any exact matches in our mock database. Try a better rank (e.g., 2000) or a different exam.</p>
            </div>
          ) : (
            <div>
              <div className="mb-6 flex justify-between items-end">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Great News!</h2>
                  <p className="text-slate-600">You have high chances of admission in {colleges.length} colleges.</p>
                </div>
              </div>
              
              <div className="space-y-4">
                {colleges.map((college) => (
                  <div key={college.id} className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-2 h-full bg-emerald-500"></div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <Link href={`/college/${college.id}`}>
                          <h3 className="text-lg font-bold text-slate-900 hover:text-indigo-600 transition-colors mb-1">{college.name}</h3>
                        </Link>
                        <div className="flex items-center gap-4 text-sm text-slate-500">
                          <span>{college.location}</span>
                          <span className="flex items-center gap-1 font-medium text-amber-600">
                            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> {college.rating}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center mt-4 sm:mt-0">
                        <div className="text-sm text-slate-500 mb-1 hidden sm:block">Avg Fees</div>
                        <div className="font-bold text-slate-900 flex items-center bg-slate-50 px-3 py-1 rounded-lg border border-slate-100">
                          <IndianRupee className="w-4 h-4 mr-1 text-slate-500" /> {(college.fees / 100000).toFixed(2)}L
                        </div>
                        <Link href={`/college/${college.id}`} className="sm:hidden text-indigo-600 font-medium text-sm">View &rarr;</Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
