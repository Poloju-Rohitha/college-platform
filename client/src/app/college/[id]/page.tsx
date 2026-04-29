"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { MapPin, IndianRupee, Star, BookOpen, Briefcase, GraduationCap, ChevronLeft, CheckCircle2 } from "lucide-react";

type Course = {
  id: number;
  name: string;
  fees: number;
};

type College = {
  id: number;
  name: string;
  location: string;
  fees: number;
  rating: number;
  placementPct: number;
  examRequired: string;
  basicInfo: string;
  courses: Course[];
};

export default function CollegeDetail() {
  const { id } = useParams();
  const [college, setCollege] = useState<College | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) fetchCollege();
  }, [id]);

  const fetchCollege = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/colleges/${id}`);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setCollege(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!college) {
    return <div className="text-center py-20 text-slate-500">College not found</div>;
  }

  return (
    <div className="max-w-5xl mx-auto">
      <Link href="/" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-indigo-600 mb-6 transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Colleges
      </Link>

      {/* Hero Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
        <div className="h-48 bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 relative">
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        </div>
        <div className="px-8 pb-8 relative">
          <div className="absolute -top-16 left-8 w-32 h-32 bg-white rounded-2xl p-2 shadow-lg border border-slate-100 flex items-center justify-center">
            <span className="font-bold text-5xl text-indigo-600">{college.name.charAt(0)}</span>
          </div>
          
          <div className="pt-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">{college.name}</h1>
              <div className="flex flex-wrap items-center gap-4 text-slate-600 text-sm">
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-slate-400" /> {college.location}</span>
                <span className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full font-medium border border-amber-200">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" /> {college.rating}/5 Rating
                </span>
                <span className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-medium border border-emerald-200">
                  <Briefcase className="w-4 h-4" /> {college.placementPct}% Placement
                </span>
              </div>
            </div>
            
            <button className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-sm shadow-indigo-200 transition-colors">
              Apply Now
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" /> Overview
            </h2>
            <p className="text-slate-600 leading-relaxed">
              {college.basicInfo}
            </p>
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div>
                <p className="text-xs text-slate-500 mb-1">Avg. Fees/Year</p>
                <p className="font-semibold text-slate-900">₹{(college.fees / 100000).toFixed(2)}L</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Accepted Exam</p>
                <p className="font-semibold text-slate-900">{college.examRequired}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Highest Package</p>
                <p className="font-semibold text-slate-900">₹45.0L</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Campus Size</p>
                <p className="font-semibold text-slate-900">300+ Acres</p>
              </div>
            </div>
          </section>

          <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-indigo-600" /> Courses & Fees
            </h2>
            <div className="space-y-4">
              {college.courses.map(course => (
                <div key={course.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-slate-100 hover:border-indigo-100 rounded-xl transition-colors bg-white">
                  <div>
                    <h3 className="font-semibold text-slate-900">{course.name}</h3>
                    <p className="text-sm text-slate-500 mt-1 flex items-center gap-4">
                      <span>4 Years</span>
                      <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                      <span>Full Time</span>
                    </p>
                  </div>
                  <div className="mt-4 sm:mt-0 text-left sm:text-right">
                    <p className="font-bold text-lg text-slate-900 flex items-center sm:justify-end">
                      <IndianRupee className="w-4 h-4 mr-1" /> {(course.fees / 100000).toFixed(2)}L
                    </p>
                    <p className="text-xs text-slate-500">First Year Fees</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Highlights</h2>
            <ul className="space-y-3">
              {[
                "UGC Approved",
                "AICTE Recognized",
                "NAAC 'A++' Grade",
                "World Class Infrastructure"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-2xl shadow-md text-white">
            <h2 className="text-xl font-bold mb-2">Need Admission Help?</h2>
            <p className="text-indigo-100 text-sm mb-6">Our experts are here to guide you through the process.</p>
            <button className="w-full py-2.5 bg-white text-indigo-600 font-medium rounded-lg shadow-sm hover:bg-slate-50 transition-colors">
              Talk to Expert
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
