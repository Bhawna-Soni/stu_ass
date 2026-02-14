
import React, { useState, useEffect } from "react";

function Model({ show, onClose }) {
  const initialFormState = {
    name: "",
    class_id: "",
    section_id: "",
    phone: "",
    status: "Active",
  };

  const [form, setForm] = useState(initialFormState);

  const [classList, setClassList] = useState([]);
  const [sectionList, setSectionList] = useState([]);
  const [sectionsForClass, setSectionsForClass] = useState([]);

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!show) return;

    async function fetchOptions() {
      setLoading(true);
      setError("");
      try {
        const [clsRes, secRes] = await Promise.all([
          fetch("/api/classes"),
          fetch("/api/sections"),
        ]);
        if (!clsRes.ok || !secRes.ok)
          throw new Error("Failed to fetch class or section data");

        const [clsData, secData] = await Promise.all([
          clsRes.json(),
          secRes.json(),
        ]);

        setClassList(clsData);
        setSectionList(secData);
      } catch (err) {
        setError("Error retrieving class/section information.");
        setClassList([]);
        setSectionList([]);
      } finally {
        setLoading(false);
      }
    }

    fetchOptions();
  }, [show]);

   useEffect(() => {
    if (!form.class_id) {
      setSectionsForClass([]);
      return;
    }
    setSectionsForClass(
      sectionList.filter((sec) => sec.class_id === form.class_id)
    );
  }, [form.class_id, sectionList]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      if (name === "class_id") {
        return { ...prev, [name]: value, section_id: "" };
      }
      return { ...prev, [name]: value };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    if (
      !form.name.trim() ||
      !form.class_id ||
      !form.section_id ||
      !form.phone.trim() ||
      !form.status
    ) {
      setError("All fields are required.");
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result?.message || "Failed to add student");
      setSuccess("Student added successfully!");
      setForm(initialFormState);
      setTimeout(() => {
        setSuccess("");
        onClose();
      }, 900);
    } catch (err) {
      setError(err.message || "Failed to add student.");
    }
    setSubmitting(false);
  };

   useEffect(() => {
    if (!show) {
      setForm(initialFormState);
      setError("");
      setSuccess("");
      setSubmitting(false);
      setLoading(false);
    }
  }, [show]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
      <div className="relative bg-white p-8 rounded-lg min-w-[320px] shadow-lg w-full max-w-md">
        <button
          className="absolute top-3 right-3 text-xl text-gray-400 hover:text-gray-700 transition-all"
          onClick={onClose}
          disabled={submitting}
          aria-label="Close"
        >
          &times;
        </button>
        <h2 className="text-xl font-semibold mb-6 text-center">Add Student</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              required
              disabled={submitting || loading}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              autoFocus
            />
          </div>
          <div className="mb-4">
            <select
              name="class_id"
              value={form.class_id}
              onChange={handleChange}
              required
              disabled={submitting || loading || !classList.length}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
            >
              <option value="">Select Class</option>
              {classList.map((cls) => (
                <option key={cls.class_id} value={cls.class_id}>
                  {cls.class_name}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4">
            <select
              name="section_id"
              value={form.section_id}
              onChange={handleChange}
              required
              disabled={
                submitting || loading || !form.class_id || !sectionsForClass.length
              }
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
            >
              <option value="">Select Section</option>
              {sectionsForClass.map((sec) => (
                <option key={sec.sec_id} value={sec.sec_id}>
                  {sec.section_name}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4">
            <input
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              required
              type="tel"
              disabled={submitting || loading}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div className="mb-6">
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              required
              disabled={submitting || loading}
              className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
          {error && (
            <div className="mb-4 text-red-600 text-center text-sm font-medium">{error}</div>
          )}
          {success && (
            <div className="mb-4 text-green-600 text-center text-sm font-medium">{success}</div>
          )}
          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition-all w-full font-medium disabled:opacity-60"
            disabled={submitting || loading}
          >
            {submitting ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Model;