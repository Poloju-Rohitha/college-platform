"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, MapPin, IndianRupee, Star, Filter } from "lucide-react";

type College = {
  id: number;
  name: string;
  location: string;
  fees: number;
  rating: number;
  placementPct: number;
  examRequired: string;
  basicInfo: string;
};

export default function Home() {
  const [colleges, setColleges] = useState<College[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchColleges();
  }, [search]);

  const fetchColleges = async () => {
    try {
      const url = new URL("http://localhost:3001/api/colleges");
      if (search) url.searchParams.append("search", search);
      
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setColleges(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 shrink-0">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm sticky top-24">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-indigo-600" />
            <h2 className="font-semibold text-lg">Filters</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="College name..."
                  className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            {/* More filters can be added here */}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Top Colleges in India</h1>
          <p className="text-slate-500">Discover and compare the best institutions for your future.</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {colleges.map((college) => (
              <div key={college.id} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all group overflow-hidden flex flex-col">
                <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600 relative">
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="absolute -bottom-6 left-6 w-16 h-16 bg-white rounded-lg p-2 shadow-sm border border-slate-100 flex items-center justify-center">
                    <span className="font-bold text-2xl text-indigo-600">{college.name.charAt(0)}</span>
                  </div>
                </div>
                
                <div className="p-6 pt-10 flex-1 flex flex-col">
                  <Link href={`/college/${college.id}`}>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                      {college.name}
                    </h3>
                  </Link>
                  
                  <div className="flex items-center gap-4 text-sm text-slate-600 mb-4">
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {college.location}</span>
                    <span className="flex items-center gap-1 text-amber-500 font-medium"><Star className="w-4 h-4 fill-amber-500" /> {college.rating}/5</span>
                  </div>

                  <div className="mt-auto pt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Average Fees</p>
                      <p className="font-semibold text-slate-900 flex items-center">
                        <IndianRupee className="w-3 h-3 mr-1" /> {(college.fees / 100000).toFixed(1)}L
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Exam Required</p>
                      <p className="font-medium text-slate-900">{college.examRequired}</p>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <Link href={`/college/${college.id}`} className="block w-full py-2.5 px-4 bg-slate-50 hover:bg-slate-100 text-center text-sm font-medium text-indigo-600 rounded-lg transition-colors border border-slate-200">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
            
            {colleges.length === 0 && (
              <div className="col-span-full py-12 text-center text-slate-500 bg-white rounded-xl border border-slate-200 border-dashed">
                No colleges found matching your criteria.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
