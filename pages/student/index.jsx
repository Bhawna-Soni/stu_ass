import Search from "@/component/Search";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [classList, setClassList] = useState([]);
  const [sectionList, setSectionList] = useState([]);
  const [sectionFilter, setSectionFilter] = useState({}); 
  const [searchQuery, setSearchQuery] = useState("");

 
  const [confirmDelete, setConfirmDelete] = useState({
    open: false,
    studentId: null,
    studentName: "",
  });

  const fetchStudents = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/students");
      if (!res.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await res.json();
      if (Array.isArray(data)) {
        setStudents(data);
      } else if (data && typeof data === "object") {
        setStudents([data]);
      } else {
        setStudents([]);
      }
    } catch (err) {
      setError("Failed to load students.");
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteStudent = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/students?id=${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete");
      await fetchStudents();
    } catch (err) {
      setError("Failed to delete student.");
      setLoading(false);
    } finally {
      setConfirmDelete({ open: false, studentId: null, studentName: "" });
    }
  };
   const handleSearch = (query) => {
    const trimmedQuery = query.trim();
    setSearchQuery(query);

   if (!trimmedQuery) {
      fetchStudents();
      return;
    }

    setStudents(
      students.filter((student) => {
        const cls = classList.find((c) => c.class_id === student.class_id);
        const sec = sectionList.find((s) => s.sec_id === student.section_id);

        const nameMatch =
          student.name &&
          student.name.toLowerCase().includes(trimmedQuery.toLowerCase());
        const phoneMatch =
          student.phone &&
          student.phone.toLowerCase().includes(trimmedQuery.toLowerCase());
        const classMatch =
          cls &&
          cls.class_name &&
          cls.class_name.toLowerCase().includes(trimmedQuery.toLowerCase());
        const sectionMatch =
          sec &&
          sec.section_name &&
          sec.section_name.toLowerCase().includes(trimmedQuery.toLowerCase());

        return nameMatch || phoneMatch || classMatch || sectionMatch;
      })
    );
  };

  useEffect(() => {
    fetchStudents();
     }, []);


  return (
    <div className="p-6">
      <div className="w-full flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-3">
        <div className="text-xl font-bold mb-2 md:mb-0">Students</div>
        <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
          <div className="md:w-72 w-full">
            <Search onSearch={handleSearch} />
          </div>
          <Link href="/student/add">
            <button className="bg-blue-600 text-white text-[10px] px-2 rounded w-full md:w-auto" style={{ minHeight: "unset", height: "28px" }}>
              Add Student
            </button>
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="text-center my-6">Loading...</div>
      ) : error ? (
        <div className="text-red-500 text-center my-6">{error}</div>
      ) : (
        <div className="overflow-x-auto rounded-lg shadow border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200 bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                 Phone
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Class
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Section
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {students.length > 0 ? (
                students.map((s) => (
                  <tr key={s.adm_id} className="hover:bg-blue-50 transition">
                    <td className="px-6 py-3 whitespace-nowrap text-gray-900 font-medium">
                      {s.name ?? "-"}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-gray-900 font-medium">
                      {s.phone ?? "-"}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-gray-700">
                      {s.class_name}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-gray-700">
                      {s.section_name}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap text-center">
                      <Link href={`/student/edit/${s.adm_id}`}>
                        <button className="bg-blue-100 text-blue-700 px-3 py-1 rounded mr-2 hover:bg-blue-200 font-semibold text-sm transition">
                          Edit
                        </button>
                      </Link>
                      <button
                        onClick={() =>
                          setConfirmDelete({
                            open: true,
                            studentId: s.adm_id,
                            studentName: s.name,
                          })
                        }
                        className="bg-red-100 text-red-700 px-3 py-1 rounded hover:bg-red-200 font-semibold text-sm transition"
                        disabled={loading}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center px-6 py-8 text-gray-500">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmDelete.open && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-30"
        >
          <div className="bg-white p-6 rounded shadow-lg max-w-sm w-full z-50">
            <h2 className="text-lg font-bold mb-4 text-gray-900">Confirm Delete</h2>
            <p className="mb-6 text-gray-700">
              Are you sure you want to delete
              <span className="font-semibold text-red-600 mx-1">{confirmDelete.studentName || "this student"}</span>?
              This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() =>
                  setConfirmDelete({ open: false, studentId: null, studentName: "" })
                }
                className="px-4 py-2 rounded bg-gray-100 text-gray-700 hover:bg-gray-200"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                onClick={() => deleteStudent(confirmDelete.studentId)}
                className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
                disabled={loading}
              >
                {loading ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
