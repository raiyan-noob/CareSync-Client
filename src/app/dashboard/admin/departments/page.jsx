"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Stethoscope, Plus, Trash2 } from "lucide-react";
import AdminLayout from "@/components/dashboard/admin/AdminLayout";
import { apiRequest } from "@/lib/api";

export default function AdminDepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: "",
    description: "",
    icon: "Stethoscope",
    commonConditions: "",
  });
  const [saving, setSaving] = useState(false);

  async function loadDepartments() {
    try {
      const res = await apiRequest("/departments");
      setDepartments(res.departments || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDepartments();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await apiRequest("/departments", {
        method: "POST",
        body: form,
      });
      toast.success("Medical department added!");
      setForm({ name: "", description: "", icon: "Stethoscope", commonConditions: "" });
      loadDepartments();
    } catch (error) {
      toast.error(error.message || "Failed to add department.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    try {
      await apiRequest(`/departments/${id}`, { method: "DELETE" });
      toast.success("Department removed.");
      loadDepartments();
    } catch (error) {
      toast.error(error.message || "Failed to remove department.");
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <Stethoscope className="w-6 h-6 text-teal-600" />
            Manage Medical Departments
          </h1>
          <p className="text-sm text-base-content/70">
            Add or manage specialist categories displayed across CareSync search and AI triage.
          </p>
        </div>

        {/* Add Department Form */}
        <form
          onSubmit={handleCreate}
          className="bg-base-100 border border-base-300 rounded-2xl p-5 shadow-sm space-y-4"
        >
          <h2 className="font-bold text-base">Add New Department</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="Department Name (e.g., Psychiatry)"
              className="input input-bordered input-sm rounded-xl"
            />
            <input
              type="text"
              value={form.commonConditions}
              onChange={(e) => setForm((p) => ({ ...p, commonConditions: e.target.value }))}
              placeholder="Common Conditions (comma-separated)"
              className="input input-bordered input-sm rounded-xl"
            />
          </div>
          <textarea
            rows={2}
            required
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            placeholder="Brief description of what this department treats..."
            className="textarea textarea-bordered w-full rounded-xl text-sm"
          />
          <button
            type="submit"
            disabled={saving}
            className="btn btn-sm bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl gap-1"
          >
            <Plus className="w-4 h-4" />
            {saving ? "Adding..." : "Add Department"}
          </button>
        </form>

        {/* Department List */}
        {loading ? (
          <div className="skeleton h-40 rounded-2xl" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {departments.map((dept) => (
              <div
                key={dept._id}
                className="bg-base-100 border border-base-300 rounded-2xl p-5 flex items-start justify-between gap-3 shadow-sm"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-base">{dept.name}</h3>
                    <span className="badge badge-xs bg-teal-600/15 text-teal-700 border-none">
                      {dept.doctorCount || 0} doctors
                    </span>
                  </div>
                  <p className="text-xs text-base-content/70">{dept.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(dept._id)}
                  className="btn btn-ghost btn-xs text-rose-600 shrink-0"
                  title="Delete Department"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
