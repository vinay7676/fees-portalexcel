// import { useEffect, useState, useCallback } from "react";
// import axios from "axios";
// import {
//   AlertCircle,
//   Search,
//   ChevronUp,
//   ChevronDown,
//   Users,
//   IndianRupee,
// } from "lucide-react";
// import { BASE_URL } from "./Apipath";

// const formatCurrency = (amount) =>
//   new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 0,
//   }).format(amount);

// export default function StudentPendingDues() {
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [search, setSearch] = useState("");
//   const [sortField, setSortField] = useState("pendingDues");
//   const [sortDir, setSortDir] = useState("desc");
//   const [filterCourse, setFilterCourse] = useState("All");

//   const fetchPendingDues = useCallback(async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(`${BASE_URL}/api/students/pending-dues`, {
//         withCredentials: true,
//       });
//       setStudents(res.data.students || []);
//     } catch (err) {
//       setError("Failed to load pending dues");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchPendingDues();
//     window.addEventListener("focus", fetchPendingDues);
//     return () => window.removeEventListener("focus", fetchPendingDues);
//   }, [fetchPendingDues]);

//   // --- Derived data ---
//   const courses = [
//     "All",
//     ...Array.from(new Set(students.map((s) => s.course))).sort(),
//   ];

//   const filtered = students
//     .filter((s) => {
//       const q = search.toLowerCase();
//       const matchSearch =
//         s.name.toLowerCase().includes(q) ||
//         String(s.rollno).includes(q) ||
//         s.course.toLowerCase().includes(q) ||
//         s.college.toLowerCase().includes(q);
//       const matchCourse = filterCourse === "All" || s.course === filterCourse;
//       return matchSearch && matchCourse;
//     })
//     .sort((a, b) => {
//       const mul = sortDir === "asc" ? 1 : -1;
//       if (sortField === "name") return mul * a.name.localeCompare(b.name);
//       if (sortField === "course") return mul * a.course.localeCompare(b.course);
//       return mul * ((a[sortField] || 0) - (b[sortField] || 0));
//     });

//   const totalPending = filtered.reduce((s, r) => s + (r.pendingDues || 0), 0);

//   const handleSort = (field) => {
//     if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
//     else {
//       setSortField(field);
//       setSortDir("desc");
//     }
//   };

//   const SortIcon = ({ field }) => {
//     if (sortField !== field)
//       return <ChevronUp size={14} className="text-slate-300 ml-1" />;
//     return sortDir === "asc" ? (
//       <ChevronUp size={14} className="text-indigo-500 ml-1" />
//     ) : (
//       <ChevronDown size={14} className="text-indigo-500 ml-1" />
//     );
//   };

//   const recoveryPct = (s) =>
//     s.totalFee ? Math.round((s.paidAmount / s.totalFee) * 100) : 0;

//   if (loading)
//     return (
//       <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-10 flex items-center justify-center">
//         <div className="flex items-center gap-3 text-slate-400">
//           <Users size={22} className="animate-pulse" />
//           <span className="text-base font-medium">Loading pending dues...</span>
//         </div>
//       </div>
//     );

//   if (error)
//     return (
//       <div className="rounded-3xl bg-white border border-rose-100 shadow-sm p-10 flex items-center justify-center">
//         <div className="flex items-center gap-3 text-rose-400">
//           <AlertCircle size={22} />
//           <span className="text-base font-medium">{error}</span>
//         </div>
//       </div>
//     );

//   return (
//     <div className="rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden mt-8">
//       {/* Header */}
//       <div className="px-8 py-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div className="flex items-center gap-3">
//           <div className="h-11 w-11 rounded-2xl bg-rose-50 flex items-center justify-center">
//             <AlertCircle size={22} className="text-rose-500" />
//           </div>
//           <div>
//             <h2 className="text-2xl font-bold text-slate-800">
//               Student-wise Pending Dues
//             </h2>
//             <p className="text-base text-slate-400">
//               {filtered.length} student{filtered.length !== 1 ? "s" : ""} with
//               outstanding balance
//             </p>
//           </div>
//         </div>
//         <div className="flex items-center gap-2 bg-rose-50 rounded-2xl px-4 py-2.5 self-start sm:self-auto">
//           <IndianRupee size={16} className="text-rose-500" />
//           <span className="text-xl font-medium text-rose-400">
//             Total Pending Dues
//           </span>
//           <span className="text-xl font-bold text-rose-600">
//             {formatCurrency(totalPending)}
//           </span>
//         </div>
//       </div>

//       {/* Filters */}
//       <div className="px-8 py-4 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
//         {/* Search */}
//         <div className="relative flex-1">
//           <Search
//             size={17}
//             className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//           />
//           <input
//             type="text"
//             placeholder="Search by name, roll no, course, college..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="w-full pl-10 pr-4 py-2.5 text-base rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300 transition-all placeholder:text-slate-400"
//           />
//         </div>
//         {/* Course filter */}
//         <select
//           value={filterCourse}
//           onChange={(e) => setFilterCourse(e.target.value)}
//           className="px-4 py-2.5 text-base rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300 transition-all text-slate-700 font-medium"
//         >
//           {courses.map((c) => (
//             <option key={c} value={c}>
//               {c}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto">
//         <table className="w-full min-w-[780px]">
//           <thead>
//             <tr className="bg-slate-50">
//               <th className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-slate-400">
//                 #
//               </th>
//               <SortTh
//                 label="Name"
//                 field="name"
//                 onSort={handleSort}
//                 SortIcon={SortIcon}
//                 align="left"
//               />
//               <th className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-slate-400">
//                 Roll No
//               </th>
//               <SortTh
//                 label="Course"
//                 field="course"
//                 onSort={handleSort}
//                 SortIcon={SortIcon}
//                 align="left"
//               />
//               <SortTh
//                 label="Total Fee"
//                 field="totalFee"
//                 onSort={handleSort}
//                 SortIcon={SortIcon}
//                 align="right"
//               />
//               <SortTh
//                 label="Paid"
//                 field="paidAmount"
//                 onSort={handleSort}
//                 SortIcon={SortIcon}
//                 align="right"
//               />
//               <SortTh
//                 label="Pending"
//                 field="pendingDues"
//                 onSort={handleSort}
//                 SortIcon={SortIcon}
//                 align="right"
//               />
//               <th className="px-6 py-3.5 text-right text-xs font-bold uppercase tracking-wider text-slate-400">
//                 Recovery
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {filtered.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={8}
//                   className="px-6 py-16 text-center text-base text-slate-400"
//                 >
//                   No students with pending dues found.
//                 </td>
//               </tr>
//             ) : (
//               filtered.map((s, i) => {
//                 const pct = recoveryPct(s);
//                 const barColor =
//                   pct >= 80
//                     ? "bg-emerald-500"
//                     : pct >= 50
//                       ? "bg-indigo-500"
//                       : "bg-rose-400";
//                 const pendingBadge =
//                   s.pendingDues > 50000
//                     ? "bg-rose-100 text-rose-700"
//                     : s.pendingDues > 20000
//                       ? "bg-amber-100 text-amber-700"
//                       : "bg-slate-100 text-slate-600";

//                 return (
//                   <tr
//                     key={s.rollno}
//                     className="border-t border-slate-50 hover:bg-slate-50/70 transition-colors"
//                   >
//                     <td className="px-6 py-4.5">
//                       <div className="flex items-center gap-2.5">
//                         <span className="flex-shrink-0 h-7 w-7 rounded-lg bg-indigo-50 text-indigo-600 text-xs font-bold flex items-center justify-center">
//                           {i + 1}
//                         </span>

//                       </div>
//                     </td>
//                     <td className="px-6 py-4.5">
//                       <p className="font-semibold text-slate-800 text-base">
//                         {s.name}
//                       </p>
//                       <p className="text-sm text-slate-400">{s.college}</p>
//                     </td>
//                     <td className="px-6 py-4.5">
//                       <span className="text-sm font-mono font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
//                         {s.rollno}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4.5">
//                       <p className="text-base text-slate-700 font-medium">
//                         {s.course}
//                       </p>
//                     </td>
//                     <td className="px-6 py-4.5 text-right text-base text-slate-700">
//                       {formatCurrency(s.totalFee)}
//                     </td>
//                     <td className="px-6 py-4.5 text-right text-base font-semibold text-emerald-600">
//                       {formatCurrency(s.paidAmount)}
//                     </td>
//                     <td className="px-6 py-4.5 text-right">
//                       <span
//                         className={`text-sm font-bold px-3 py-1.5 rounded-full ${pendingBadge}`}
//                       >
//                         {formatCurrency(s.pendingDues)}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4.5">
//                       <div className="flex items-center justify-end gap-2.5">
//                         <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden flex-shrink-0">
//                           <div
//                             className={`h-full rounded-full ${barColor} transition-all duration-500`}
//                             style={{ width: `${pct}%` }}
//                           />
//                         </div>
//                         <span className="text-sm font-semibold text-slate-500 w-8 text-right">
//                           {pct}%
//                         </span>
//                       </div>
//                     </td>
//                   </tr>
//                 );
//               })
//             )}
//           </tbody>

//           {/* Footer totals */}
//           {filtered.length > 0 && (
//             <tfoot>
//               <tr className="border-t-2 border-slate-200 bg-slate-50">
//                 <td
//                   colSpan={4}
//                   className="px-6 py-4.5 text-base font-bold text-slate-900"
//                 >
//                   Total ({filtered.length} students)
//                 </td>
//                 <td className="px-6 py-4.5 text-right text-base font-bold text-slate-800">
//                   {formatCurrency(
//                     filtered.reduce((a, s) => a + (s.totalFee || 0), 0),
//                   )}
//                 </td>
//                 <td className="px-6 py-4.5 text-right text-base font-bold text-emerald-600">
//                   {formatCurrency(
//                     filtered.reduce((a, s) => a + (s.paidAmount || 0), 0),
//                   )}
//                 </td>
//                 <td className="px-6 py-4.5 text-right text-base font-bold text-rose-600">
//                   {formatCurrency(totalPending)}
//                 </td>
//                 <td />
//               </tr>
//             </tfoot>
//           )}
//         </table>
//       </div>
//     </div>
//   );
// }

// function SortTh({ label, field, onSort, SortIcon, align = "right" }) {
//   return (
//     <th
//       className={`px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-400 cursor-pointer select-none hover:text-indigo-500 transition-colors text-${align}`}
//       onClick={() => onSort(field)}
//     >
//       <span
//         className={`inline-flex items-center ${align === "right" ? "justify-end w-full" : ""}`}
//       >
//         {label}
//         <SortIcon field={field} />
//       </span>
//     </th>
//   );
// }

import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import {
  AlertCircle,
  Search,
  ChevronUp,
  ChevronDown,
  Users,
  IndianRupee,
} from "lucide-react";
import { BASE_URL } from "./Apipath";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function StudentPendingDues() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("pendingDues");
  const [sortDir, setSortDir] = useState("desc");
  const [filterCourse, setFilterCourse] = useState("All");

  const fetchPendingDues = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${BASE_URL}/api/students/pending-dues`, {
        withCredentials: true,
      });
      setStudents(res.data.students || []);
    } catch (err) {
      setError("Failed to load pending dues");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPendingDues();
    window.addEventListener("focus", fetchPendingDues);
    return () => window.removeEventListener("focus", fetchPendingDues);
  }, [fetchPendingDues]);

  // --- Derived data ---
  const courses = [
    "All",
    ...Array.from(new Set(students.map((s) => s.course))).sort(),
  ];

  const filtered = students
    .filter((s) => {
      const q = search.toLowerCase();
      const matchSearch =
        s.name.toLowerCase().includes(q) ||
        String(s.rollno).includes(q) ||
        s.course.toLowerCase().includes(q) ||
        s.college.toLowerCase().includes(q);
      const matchCourse = filterCourse === "All" || s.course === filterCourse;
      return matchSearch && matchCourse;
    })
    .sort((a, b) => {
      const mul = sortDir === "asc" ? 1 : -1;
      if (sortField === "name") return mul * a.name.localeCompare(b.name);
      if (sortField === "course") return mul * a.course.localeCompare(b.course);
      return mul * ((a[sortField] || 0) - (b[sortField] || 0));
    });

  const totalPending = filtered.reduce((s, r) => s + (r.pendingDues || 0), 0);

  const handleSort = (field) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortField(field);
      setSortDir("desc");
    }
  };

  const SortIcon = ({ field }) => {
    if (sortField !== field)
      return <ChevronUp size={14} className="text-slate-300 ml-1" />;
    return sortDir === "asc" ? (
      <ChevronUp size={14} className="text-indigo-500 ml-1" />
    ) : (
      <ChevronDown size={14} className="text-indigo-500 ml-1" />
    );
  };

  const recoveryPct = (s) =>
    s.totalFee ? Math.round((s.paidAmount / s.totalFee) * 100) : 0;

  if (loading)
    return (
      <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-10 flex items-center justify-center">
        <div className="flex items-center gap-3 text-slate-400">
          <Users size={22} className="animate-pulse" />
          <span className="text-base font-medium">Loading pending dues...</span>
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
    <div className="rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden mt-8">
      {/* Header */}
      <div className="px-8 py-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-rose-50 flex items-center justify-center">
            <AlertCircle size={22} className="text-rose-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Student-wise Pending Dues
            </h2>
            <p className="text-base text-slate-400">
              {filtered.length} student{filtered.length !== 1 ? "s" : ""} with
              outstanding balance
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-rose-50 rounded-2xl px-4 py-2.5 self-start sm:self-auto">
          <IndianRupee size={16} className="text-rose-500" />
          <span className="text-xl font-medium text-rose-400">
            Total Pending Dues
          </span>
          <span className="text-xl font-bold text-rose-600">
            {formatCurrency(totalPending)}
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="px-8 py-4 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search by name, roll no, course, college..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-base rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300 transition-all placeholder:text-slate-400"
          />
        </div>
        {/* Course filter */}
        <select
          value={filterCourse}
          onChange={(e) => setFilterCourse(e.target.value)}
          className="px-4 py-2.5 text-base rounded-xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300 transition-all text-slate-700 font-medium"
        >
          {courses.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px]">
          <thead>
            <tr className="bg-slate-50">
              <th className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-slate-400">
                #
              </th>
              <SortTh
                label="Name"
                field="name"
                onSort={handleSort}
                SortIcon={SortIcon}
                align="left"
              />
              <th className="px-6 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-slate-400">
                Roll No
              </th>
              <SortTh
                label="Course"
                field="course"
                onSort={handleSort}
                SortIcon={SortIcon}
                align="left"
              />
              <SortTh
                label="Total Fee"
                field="totalFee"
                onSort={handleSort}
                SortIcon={SortIcon}
                align="right"
              />
              <SortTh
                label="Paid"
                field="paidAmount"
                onSort={handleSort}
                SortIcon={SortIcon}
                align="right"
              />
              <SortTh
                label="Pending"
                field="pendingDues"
                onSort={handleSort}
                SortIcon={SortIcon}
                align="right"
              />
              <th className="px-6 py-3.5 text-right text-xs font-bold uppercase tracking-wider text-slate-400">
                Recovery
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-6 py-16 text-center text-base text-slate-400"
                >
                  No students with pending dues found.
                </td>
              </tr>
            ) : (
              filtered.map((s, i) => {
                const pct = recoveryPct(s);

                // Color configuration mapping based on threshold
                const colorClass =
                  pct >= 80
                    ? "stroke-emerald-500"
                    : pct >= 50
                      ? "stroke-indigo-500"
                      : "stroke-rose-400";

                const pendingBadge =
                  s.pendingDues > 50000
                    ? "bg-rose-100 text-rose-700"
                    : s.pendingDues > 20000
                      ? "bg-amber-100 text-amber-700"
                      : "bg-slate-100 text-slate-600";

                // Standard radial calculations
                const radius = 14;
                const strokeWidth = 3.5;
                const circumference = 2 * Math.PI * radius; // Approx 87.96
                const strokeDashoffset =
                  circumference - (circumference * Math.min(pct, 100)) / 100;

                return (
                  <tr
                    key={s.rollno}
                    className="border-t border-slate-50 hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-6 py-4.5">
                      <div className="flex items-center gap-2.5">
                        <span className="flex-shrink-0 h-7 w-7 rounded-lg bg-indigo-50 text-indigo-600 text-xs font-bold flex items-center justify-center">
                          {i + 1}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4.5">
                      <p className="font-semibold text-slate-800 text-base">
                        {s.name}
                      </p>
                      <p className="text-sm text-slate-400">{s.college}</p>
                    </td>
                    <td className="px-6 py-4.5">
                      <span className="text-sm font-mono font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                        {s.rollno}
                      </span>
                    </td>
                    <td className="px-6 py-4.5">
                      <p className="text-base text-slate-700 font-medium">
                        {s.course}
                      </p>
                    </td>
                    <td className="px-6 py-4.5 text-right text-base text-slate-700">
                      {formatCurrency(s.totalFee)}
                    </td>
                    <td className="px-6 py-4.5 text-right text-base font-semibold text-emerald-600">
                      {formatCurrency(s.paidAmount)}
                    </td>
                    <td className="px-6 py-4.5 text-right">
                      <span
                        className={`text-sm font-bold px-3 py-1.5 rounded-full ${pendingBadge}`}
                      >
                        {formatCurrency(s.pendingDues)}
                      </span>
                    </td>
                    <td className="px-6 py-4.5">
                      <div className="flex items-center justify-end gap-3">
                        {/* Circular Progress Gauge */}
                        <div className="relative flex items-center justify-center w-9 h-9 flex-shrink-0">
                          <svg className="w-9 h-9 transform -rotate-90">
                            {/* Track */}
                            <circle
                              cx="18"
                              cy="18"
                              r={radius}
                              className="stroke-slate-100 fill-none"
                              strokeWidth={strokeWidth}
                            />
                            {/* Progress Arc */}
                            <circle
                              cx="18"
                              cy="18"
                              r={radius}
                              className={`${colorClass} fill-none transition-all duration-500`}
                              strokeWidth={strokeWidth}
                              strokeDasharray={circumference}
                              strokeDashoffset={strokeDashoffset}
                              strokeLinecap="round"
                            />
                          </svg>
                        </div>
                        <span className="text-sm font-semibold text-slate-500 w-8 text-right">
                          {pct}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>

          {/* Footer totals */}
          {filtered.length > 0 && (
            <tfoot>
              <tr className="border-t-2 border-slate-200 bg-slate-50">
                <td
                  colSpan={4}
                  className="px-6 py-4.5 text-base font-bold text-slate-900"
                >
                  Total ({filtered.length} students)
                </td>
                <td className="px-6 py-4.5 text-right text-base font-bold text-slate-800">
                  {formatCurrency(
                    filtered.reduce((a, s) => a + (s.totalFee || 0), 0),
                  )}
                </td>
                <td className="px-6 py-4.5 text-right text-base font-bold text-emerald-600">
                  {formatCurrency(
                    filtered.reduce((a, s) => a + (s.paidAmount || 0), 0),
                  )}
                </td>
                <td className="px-6 py-4.5 text-right text-base font-bold text-rose-600">
                  {formatCurrency(totalPending)}
                </td>
                <td />
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
}

function SortTh({ label, field, onSort, SortIcon, align = "right" }) {
  return (
    <th
      className={`px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-400 cursor-pointer select-none hover:text-indigo-500 transition-colors text-${align}`}
      onClick={() => onSort(field)}
    >
      <span
        className={`inline-flex items-center ${align === "right" ? "justify-end w-full" : ""}`}
      >
        {label}
        <SortIcon field={field} />
      </span>
    </th>
  );
}