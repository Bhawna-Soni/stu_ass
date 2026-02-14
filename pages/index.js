



import { useEffect, useState } from "react";

function Home() {
  const [studentCounts, setStudentCounts] = useState({
    total: 0,
    active: 0,
  });
  const [totalClasses, setTotalClasses] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSummary() {
      setLoading(true);
      try {
        const studentRes = await fetch("/api/students");
        let students = [];
        if (studentRes.ok) {
          const data = await studentRes.json();
         if (Array.isArray(data)) {
            students = data;
          } else if (typeof data === "object" && data !== null) {
            students = [data];
          }
        }
        const filteredStudents = students.filter(
          (s) => !s.is_deleted || s.is_deleted === 0
        );
        setStudentCounts({
          total: filteredStudents.length,
          active: filteredStudents.filter((s) => s.status === "Active").length,
        });

        const classRes = await fetch("/api/classes");
        let classes = [];
        if (classRes.ok) {
          const data = await classRes.json();
          if (Array.isArray(data)) {
            classes = data;
          } else if (typeof data === "object" && data !== null) {
            classes = [data];
          }
        }
        setTotalClasses(classes.length);
      } catch {
        setStudentCounts({ total: 0, active: 0 });
        setTotalClasses(0);
      }
      setLoading(false);
    }
    fetchSummary();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded p-6 text-center">
          <div className="text-gray-500 mb-1">Total Students</div>
          <div className="text-3xl font-bold">
            {loading ? "..." : studentCounts.total}
          </div>
        </div>
        <div className="bg-white shadow rounded p-6 text-center">
          <div className="text-gray-500 mb-1">Total Active Students</div>
          <div className="text-3xl font-bold">
            {loading ? "..." : studentCounts.active}
          </div>
        </div>
        <div className="bg-white shadow rounded p-6 text-center">
          <div className="text-gray-500 mb-1">Total Classes</div>
          <div className="text-3xl font-bold">
            {loading ? "..." : totalClasses}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;