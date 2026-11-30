// import { useEffect, useState, useCallback } from "react";
// import axios from "axios";
// import { BookOpen, TrendingUp, AlertCircle, CheckCircle } from "lucide-react";
// import { BASE_URL } from "./Apipath";

// const formatCurrency = (amount) =>
//   new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 0,
//   }).format(amount);

// export default function CourseStats() {
//   const [courses, setCourses] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const fetchCourseStats = useCallback(async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(`${BASE_URL}/api/students/course-stats`, {
//         withCredentials: true,
//       });
//       setCourses(res.data.courses || []);
//     } catch (err) {
//       setError("Failed to load course data");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchCourseStats();
//     window.addEventListener("focus", fetchCourseStats);
//     return () => window.removeEventListener("focus", fetchCourseStats);
//   }, [fetchCourseStats]);

//   const totals = courses.reduce(
//     (a, r) => ({
//       count: a.count + r.count,
//       totalFee: a.totalFee + r.totalFee,
//       collected: a.collected + r.collected,
//       pending: a.pending + r.pending,
//     }),
//     { count: 0, totalFee: 0, collected: 0, pending: 0 },
//   );

//   const overallPct = totals.totalFee
//     ? Math.round((totals.collected / totals.totalFee) * 100)
//     : 0;

//   if (loading)
//     return (
//       <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-10 flex items-center justify-center">
//         <div className="flex items-center gap-3 text-slate-400">
//           <BookOpen size={20} className="animate-pulse" />
//           <span className="text-sm font-medium">
//             Loading course breakdown...
//           </span>
//         </div>
//       </div>
//     );

//   if (error)
//     return (
//       <div className="rounded-3xl bg-white border border-rose-100 shadow-sm p-10 flex items-center justify-center">
//         <div className="flex items-center gap-3 text-rose-400">
//           <AlertCircle size={20} />
//           <span className="text-sm font-medium">{error}</span>
//         </div>
//       </div>
//     );

//   return (
//     <div className="rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden">
//       {/* Header */}
//       <div className="px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100">
//         <div className="flex items-center gap-3">
//           <div className="h-10 w-10 rounded-2xl bg-indigo-50 flex items-center justify-center">
//             <BookOpen size={20} className="text-indigo-600" />
//           </div>
//           <div>
//             <h2 className="text-xl font-bold text-slate-800">
//               Course-wise Fee Breakdown
//             </h2>
//             <p className="text-md text-slate-400">
//               {courses.length} courses · {totals.count} students
//             </p>
//           </div>
//         </div>

//         {/* Overall recovery pill */}
//         <div className="flex items-center gap-3 bg-slate-50 rounded-2xl px-4 py-2.5 self-start sm:self-auto">
//           <TrendingUp size={20} className="text-indigo-500" />
//           <span className="text-lg font-medium text-slate-500">
//             Overall recovery
//           </span>
//           <span className="text-lg font-bold text-indigo-600">
//             {overallPct}%
//           </span>
//         </div>
//       </div>

//       {/* Summary Cards */}
//       <div className="grid grid-cols-3 divide-x divide-slate-100 border-b border-slate-100 ">
//         <SummaryCell
//           label="Total Revenue"
//           value={formatCurrency(totals.totalFee)}
//           color="text-slate-800 "
//         />
//         <SummaryCell
//           label="Collected"
//           value={formatCurrency(totals.collected)}
//           color="text-emerald-600"
//           icon={<CheckCircle size={13} className="text-emerald-500" />}
//         />
//         <SummaryCell
//           label="Pending"
//           value={formatCurrency(totals.pending)}
//           color="text-rose-500"
//           icon={<AlertCircle size={13} className="text-rose-400" />}
//         />
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto">
//         <table className="w-full min-w-[640px]">
//           <thead>
//             <tr className="bg-slate-50 ">
//               <th className="px-6 py-5 text-left text-[15px] font-bold uppercase tracking-wider text-slate-900">
//                 Course
//               </th>
//               <th className="px-6 py-5 text-right text-[15px] font-bold uppercase tracking-wider text-slate-900">
//                 Students
//               </th>
//               <th className="px-6 py-5 text-right text-[15px] font-bold uppercase tracking-wider text-slate-900">
//                 Total Fee
//               </th>
//               <th className="px-6 py-5 text-right text-[15px] font-bold uppercase tracking-wider text-slate-900">
//                 Collected
//               </th>
//               <th className="px-6 py-5 text-right text-[15px] font-bold uppercase tracking-wider text-slate-900">
//                 Pending
//               </th>
//               <th className="px-6 py-5 text-right text-[15px] font-bold uppercase tracking-wider text-slate-900">
//                 Recovery
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {courses.map((r, i) => {
//               const pct = r.totalFee
//                 ? Math.round((r.collected / r.totalFee) * 100)
//                 : 0;
//               const barColor =
//                 pct >= 80
//                   ? "bg-emerald-500"
//                   : pct >= 50
//                     ? "bg-indigo-500"
//                     : "bg-rose-400";

//               return (
//                 <tr
//                   key={r.course}
//                   className="border-t border-slate-50 hover:bg-slate-50/70 transition-colors"
//                 >
//                   <td className="px-6 py-4">
//                     <div className="flex items-center gap-2.5">
//                       <span className="flex-shrink-0 h-6 w-6 rounded-lg bg-indigo-50 text-indigo-600 text-[10px] font-bold flex items-center justify-center">
//                         {i + 1}
//                       </span>
//                       <span className="font-semibold text-slate-800 text-sm">
//                         {r.course}
//                       </span>
//                     </div>
//                   </td>
//                   <td className="px-6 py-4 text-right">
//                     <span className="bg-slate-100 text-slate-600 text-xs font-semibold px-2.5 py-0.5 rounded-full">
//                       {r.count}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 text-right text-sm text-slate-700">
//                     {formatCurrency(r.totalFee)}
//                   </td>
//                   <td className="px-6 py-4 text-right text-sm font-semibold text-emerald-600">
//                     {formatCurrency(r.collected)}
//                   </td>
//                   <td className="px-6 py-4 text-right text-sm font-semibold text-rose-500">
//                     {formatCurrency(r.pending)}
//                   </td>
//                   <td className="px-6 py-4">
//                     <div className="flex items-center justify-end gap-2.5">
//                       <div className="w-20 h-1.5 rounded-full bg-slate-100 overflow-hidden flex-shrink-0">
//                         <div
//                           className={`h-full rounded-full ${barColor} transition-all duration-500`}
//                           style={{ width: `${pct}%` }}
//                         />
//                       </div>
//                       <span className="text-xs font-semibold text-slate-500 w-8 text-right">
//                         {pct}%
//                       </span>
//                     </div>
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>

//           {/* Totals footer row */}
//           <tfoot>
//             <tr className="border-t-2 border-slate-200 bg-slate-50">
//               <td className="px-6 py-4 text-sm font-bold text-slate-800">
//                 All Courses
//               </td>
//               <td className="px-6 py-4 text-right">
//                 <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2.5 py-0.5 rounded-full">
//                   {totals.count}
//                 </span>
//               </td>
//               <td className="px-6 py-4 text-right text-sm font-bold text-slate-800">
//                 {formatCurrency(totals.totalFee)}
//               </td>
//               <td className="px-6 py-4 text-right text-sm font-bold text-emerald-600">
//                 {formatCurrency(totals.collected)}
//               </td>
//               <td className="px-6 py-4 text-right text-sm font-bold text-rose-500">
//                 {formatCurrency(totals.pending)}
//               </td>
//               <td className="px-6 py-4">
//                 <div className="flex items-center justify-end gap-2.5">
//                   <div className="w-20 h-1.5 rounded-full bg-slate-200 overflow-hidden flex-shrink-0">
//                     <div
//                       className="h-full rounded-full bg-indigo-600"
//                       style={{ width: `${overallPct}%` }}
//                     />
//                   </div>
//                   <span className="text-xs font-bold text-indigo-600 w-8 text-right">
//                     {overallPct}%
//                   </span>
//                 </div>
//               </td>
//             </tr>
//           </tfoot>
//         </table>
//       </div>
//     </div>
//   );
// }

// function SummaryCell({ label, value, color, icon }) {
//   return (
//     <div className="px-6 py-4">
//       <div className="flex items-center gap-1.5 mb-1">
//         {icon}
//         <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
//           {label}
//         </span>
//       </div>
//       <p className={`text-lg font-bold ${color}`}>{value}</p>
//     </div>
//   );
// }

import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { BookOpen, TrendingUp, AlertCircle, CheckCircle } from "lucide-react";
import { BASE_URL } from "./Apipath";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function CourseStats() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCourseStats = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${BASE_URL}/api/students/course-stats`, {
        withCredentials: true,
      });
      setCourses(res.data.courses || []);
    } catch (err) {
      setError("Failed to load course data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourseStats();
    window.addEventListener("focus", fetchCourseStats);
    return () => window.removeEventListener("focus", fetchCourseStats);
  }, [fetchCourseStats]);

  const totals = courses.reduce(
    (a, r) => ({
      count: a.count + r.count,
      totalFee: a.totalFee + r.totalFee,
      collected: a.collected + r.collected,
      pending: a.pending + r.pending,
    }),
    { count: 0, totalFee: 0, collected: 0, pending: 0 },
  );

  const overallPct = totals.totalFee
    ? Math.round((totals.collected / totals.totalFee) * 100)
    : 0;

  if (loading)
    return (
      <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-10 flex items-center justify-center">
        <div className="flex items-center gap-3 text-slate-400">
          <BookOpen size={22} className="animate-pulse" />
          <span className="text-base font-medium">
            Loading course breakdown...
          </span>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="rounded-3xl bg-white border border-rose-100 shadow-sm p-10 flex items-center justify-center">
        <div className="flex items-center gap-3 text-rose-400">
          <AlertCircle size={22} />
          <span className="text-base font-medium">{error}</span>
        </div>
      </div>
    );

  return (
    <div className="rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-indigo-50 flex items-center justify-center">
            <BookOpen size={22} className="text-indigo-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Course-wise Fee Breakdown
            </h2>
            <p className="text-base text-slate-400">
              {courses.length} courses · {totals.count} students
            </p>
          </div>
        </div>

        {/* Overall recovery pill */}
        <div className="flex items-center gap-3 bg-slate-50 rounded-2xl px-4 py-2.5 self-start sm:self-auto">
          <TrendingUp size={22} className="text-indigo-500" />
          <span className="text-xl font-medium text-slate-500">
            Overall recovery
          </span>
          <span className="text-xl font-bold text-indigo-600">
            {overallPct}%
          </span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 divide-x divide-slate-100 border-b border-slate-100 ">
        <SummaryCell
          label="Total Revenue"
          value={formatCurrency(totals.totalFee)}
          color="text-slate-800 "
        />
        <SummaryCell
          label="Collected"
          value={formatCurrency(totals.collected)}
          color="text-emerald-600"
          icon={<CheckCircle size={15} className="text-emerald-500" />}
        />
        <SummaryCell
          label="Pending"
          value={formatCurrency(totals.pending)}
          color="text-rose-500"
          icon={<AlertCircle size={15} className="text-rose-400" />}
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="bg-slate-50 ">
              <th className="px-6 py-5 text-left text-[17px] font-bold uppercase tracking-wider text-slate-900">
                Course
              </th>
              <th className="px-6 py-5 text-right text-[17px] font-bold uppercase tracking-wider text-slate-900">
                Students
              </th>
              <th className="px-6 py-5 text-right text-[17px] font-bold uppercase tracking-wider text-slate-900">
                Total Fee
              </th>
              <th className="px-6 py-5 text-right text-[17px] font-bold uppercase tracking-wider text-slate-900">
                Collected
              </th>
              <th className="px-6 py-5 text-right text-[17px] font-bold uppercase tracking-wider text-slate-900">
                Pending
              </th>
              <th className="px-6 py-5 text-right text-[17px] font-bold uppercase tracking-wider text-slate-900">
                Recovery
              </th>
            </tr>
          </thead>
          <tbody>
            {courses.map((r, i) => {
              const pct = r.totalFee
                ? Math.round((r.collected / r.totalFee) * 100)
                : 0;
              const barColor =
                pct >= 80
                  ? "bg-emerald-500"
                  : pct >= 50
                    ? "bg-indigo-500"
                    : "bg-rose-400";

              return (
                <tr
                  key={r.course}
                  className="border-t border-slate-50 hover:bg-slate-50/70 transition-colors"
                >
                  <td className="px-6 py-4.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex-shrink-0 h-7 w-7 rounded-lg bg-indigo-50 text-indigo-600 text-xs font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <span className="font-semibold text-slate-800 text-base">
                        {r.course}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4.5 text-right">
                    <span className="bg-slate-100 text-slate-600 text-sm font-semibold px-2.5 py-0.5 rounded-full">
                      {r.count}
                    </span>
                  </td>
                  <td className="px-6 py-4.5 text-right text-base text-slate-700">
                    {formatCurrency(r.totalFee)}
                  </td>
                  <td className="px-6 py-4.5 text-right text-base font-semibold text-emerald-600">
                    {formatCurrency(r.collected)}
                  </td>
                  <td className="px-6 py-4.5 text-right text-base font-semibold text-rose-500">
                    {formatCurrency(r.pending)}
                  </td>
                  <td className="px-6 py-4.5">
                    <div className="flex items-center justify-end gap-2.5">
                      <div className="w-20 h-1.5 rounded-full bg-slate-100 overflow-hidden flex-shrink-0">
                        <div
                          className={`h-full rounded-full ${barColor} transition-all duration-500`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-slate-500 w-8 text-right">
                        {pct}%
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>

          {/* Totals footer row */}
          <tfoot>
            <tr className="border-t-2 border-slate-200 bg-slate-50">
              <td className="px-6 py-4.5 text-base font-bold text-slate-800">
                All Courses
              </td>
              <td className="px-6 py-4.5 text-right">
                <span className="bg-indigo-100 text-indigo-700 text-sm font-bold px-2.5 py-0.5 rounded-full">
                  {totals.count}
                </span>
              </td>
              <td className="px-6 py-4.5 text-right text-base font-bold text-slate-800">
                {formatCurrency(totals.totalFee)}
              </td>
              <td className="px-6 py-4.5 text-right text-base font-bold text-emerald-600">
                {formatCurrency(totals.collected)}
              </td>
              <td className="px-6 py-4.5 text-right text-base font-bold text-rose-500">
                {formatCurrency(totals.pending)}
              </td>
              <td className="px-6 py-4.5">
                <div className="flex items-center justify-end gap-2.5">
                  <div className="w-20 h-1.5 rounded-full bg-slate-200 overflow-hidden flex-shrink-0">
                    <div
                      className="h-full rounded-full bg-indigo-600"
                      style={{ width: `${overallPct}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-indigo-600 w-8 text-right">
                    {overallPct}%
                  </span>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

function SummaryCell({ label, value, color, icon }) {
  return (
    <div className="px-6 py-4">
      <div className="flex items-center gap-1.5 mb-1">
        {icon}
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          {label}
        </span>
      </div>
      <p className={`text-xl font-bold ${color}`}>{value}</p>
    </div>
  );
}