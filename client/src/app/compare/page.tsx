"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, X, ArrowRight, IndianRupee, Star, Briefcase, ChevronRight } from "lucide-react";

type College = {
  id: number;
  name: string;
  location: string;
  fees: number;
  rating: number;
  placementPct: number;
  examRequired: string;
};

export default function Compare() {
  const [colleges, setColleges] = useState<College[]>([]);
  const [allColleges, setAllColleges] = useState<College[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllColleges();
  }, []);

  useEffect(() => {
    if (selectedIds.length > 0) {
      fetchComparison();
    } else {
      setColleges([]);
    }
  }, [selectedIds]);

  const fetchAllColleges = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/colleges/compare`);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setAllColleges(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchComparison = async () => {
    try {
      const res = await fetch(`http://localhost:3001/api/colleges/compare?ids=${selectedIds.join(",")}`);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setColleges(data);
    } catch (error) {
      console.error(error);
    }
  };

  const toggleCollege = (id: number) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      if (selectedIds.length < 3) {
        setSelectedIds([...selectedIds, id]);
      } else {
        alert("You can compare up to 3 colleges at a time.");
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8 text-center max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Compare Colleges</h1>
        <p className="text-slate-600">Select up to 3 colleges to see a side-by-side comparison of their fees, placements, ratings, and more to make an informed decision.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Selection Sidebar */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-1 h-[600px] flex flex-col">
          <h2 className="font-semibold text-lg mb-4 text-slate-900">Select Colleges ({selectedIds.length}/3)</h2>
          
          <div className="flex-1 overflow-y-auto pr-2 space-y-3">
            {loading ? (
              <div className="flex justify-center py-10">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600"></div>
              </div>
            ) : (
              allColleges.map((college) => {
                const isSelected = selectedIds.includes(college.id);
                return (
                  <button
                    key={college.id}
                    onClick={() => toggleCollege(college.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      isSelected 
                        ? "border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600" 
                        : "border-slate-200 hover:border-indigo-300 bg-white"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className={`font-medium text-sm ${isSelected ? "text-indigo-900" : "text-slate-700"}`}>
                        {college.name}
                      </span>
                      {isSelected ? (
                        <X className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      ) : (
                        <Plus className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      )}
                    </div>
                  </button>
                )
              })
            )}
          </div>
        </div>

        {/* Comparison Area */}
        <div className="lg:col-span-3">
          {colleges.length === 0 ? (
            <div className="h-[600px] border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-500 bg-white">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <ChevronRight className="w-8 h-8 text-slate-300" />
              </div>
              <p>Select colleges from the left to start comparing</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden overflow-x-auto">
              <table className="w-full min-w-[800px] text-left border-collapse">
                <thead>
                  <tr>
                    <th className="p-6 bg-slate-50 border-b border-slate-200 w-1/4 font-semibold text-slate-500 uppercase tracking-wider text-xs">Features</th>
                    {colleges.map((college) => (
                      <th key={college.id} className="p-6 bg-slate-50 border-b border-l border-slate-200 w-1/4 relative">
                        <button 
                          onClick={() => toggleCollege(college.id)}
                          className="absolute top-4 right-4 p-1 rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <div className="pr-6">
                          <h3 className="font-bold text-lg text-slate-900 leading-tight mb-2">{college.name}</h3>
                          <Link href={`/college/${college.id}`} className="text-sm text-indigo-600 hover:underline font-medium inline-flex items-center">
                            View details <ArrowRight className="w-3 h-3 ml-1" />
                          </Link>
                        </div>
                      </th>
                    ))}
                    {Array.from({ length: 3 - colleges.length }).map((_, i) => (
                      <th key={`empty-${i}`} className="p-6 bg-slate-50 border-b border-l border-slate-200 w-1/4 text-center text-slate-400 font-medium">
                        Add College
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-6 font-medium text-slate-700 bg-slate-50/50">Location</td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-6 border-l border-slate-100 text-slate-600 font-medium">{college.location}</td>
                    ))}
                    {Array.from({ length: 3 - colleges.length }).map((_, i) => (
                      <td key={`empty-${i}`} className="p-6 border-l border-slate-100"></td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-6 font-medium text-slate-700 bg-slate-50/50">Average Fees</td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-6 border-l border-slate-100">
                        <span className="flex items-center text-lg font-bold text-slate-900">
                          <IndianRupee className="w-4 h-4 mr-1" /> {(college.fees / 100000).toFixed(2)}L
                        </span>
                        <span className="text-xs text-slate-500">Per Year</span>
                      </td>
                    ))}
                    {Array.from({ length: 3 - colleges.length }).map((_, i) => (
                      <td key={`empty-${i}`} className="p-6 border-l border-slate-100"></td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-6 font-medium text-slate-700 bg-slate-50/50">Placement Rate</td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-6 border-l border-slate-100">
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-12 rounded-full border-4 border-emerald-100 flex items-center justify-center relative">
                            <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                              <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" fill="none" className="text-emerald-500" strokeDasharray="125" strokeDashoffset={125 - (125 * college.placementPct) / 100} />
                            </svg>
                            <span className="text-xs font-bold text-emerald-700">{college.placementPct}%</span>
                          </div>
                          <span className="text-sm font-medium text-slate-600">Students Placed</span>
                        </div>
                      </td>
                    ))}
                    {Array.from({ length: 3 - colleges.length }).map((_, i) => (
                      <td key={`empty-${i}`} className="p-6 border-l border-slate-100"></td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-6 font-medium text-slate-700 bg-slate-50/50">Rating</td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-6 border-l border-slate-100">
                        <div className="flex items-center gap-1.5 text-lg font-bold text-slate-900">
                          {college.rating} <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
                        </div>
                        <div className="text-xs text-slate-500 mt-1">Out of 5.0</div>
                      </td>
                    ))}
                    {Array.from({ length: 3 - colleges.length }).map((_, i) => (
                      <td key={`empty-${i}`} className="p-6 border-l border-slate-100"></td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-6 font-medium text-slate-700 bg-slate-50/50">Entrance Exam</td>
                    {colleges.map((college) => (
                      <td key={college.id} className="p-6 border-l border-slate-100">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-sm font-medium">
                          {college.examRequired}
                        </span>
                      </td>
                    ))}
                    {Array.from({ length: 3 - colleges.length }).map((_, i) => (
                      <td key={`empty-${i}`} className="p-6 border-l border-slate-100"></td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
