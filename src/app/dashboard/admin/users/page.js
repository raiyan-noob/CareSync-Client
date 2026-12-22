"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Users } from "lucide-react";
import AdminLayout from "@/components/dashboard/admin/AdminLayout";
import StatusBadge from "@/components/common/StatusBadge";
import { apiRequest } from "@/lib/api";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadUsers() {
    try {
      const res = await apiRequest("/admin/users");
      setUsers(res.users || []);
    } catch (error) {
      toast.error(error.message || "Failed to load users.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function handleUpdateUser(userId, payload, msg) {
    try {
      await apiRequest(`/admin/users/${userId}`, {
        method: "PATCH",
        body: payload,
      });
      toast.success(msg);
      loadUsers();
    } catch (error) {
      toast.error(error.message || "Could not update user.");
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <Users className="w-6 h-6 text-teal-600" />
            User Role & Account Management
          </h1>
          <p className="text-sm text-base-content/70">
            Manage platform roles (Patient, Specialist/Operator, Admin) and account statuses.
          </p>
        </div>

        <div className="bg-base-100 border border-base-300 rounded-2xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-8 text-center">
              <span className="loading loading-spinner text-teal-600" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="table table-zebra text-sm">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th className="text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td>
                        <div className="flex items-center gap-2.5">
                          <img
                            src={u.avatar}
                            alt={u.name}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <span className="font-semibold">{u.name}</span>
                        </div>
                      </td>
                      <td className="text-xs text-base-content/75">{u.email}</td>
                      <td>
                        <select
                          value={u.role}
                          onChange={(e) =>
                            handleUpdateUser(
                              u._id,
                              { role: e.target.value },
                              `Updated ${u.name}'s role to ${e.target.value}.`
                            )
                          }
                          className="select select-bordered select-xs rounded-lg"
                        >
                          <option value="patient">Patient</option>
                          <option value="operator">Operator (Doctor)</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                      <td>
                        <StatusBadge status={u.status || "active"} />
                      </td>
                      <td className="text-right">
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateUser(
                              u._id,
                              { status: u.status === "suspended" ? "active" : "suspended" },
                              u.status === "suspended"
                                ? `${u.name} reactivated.`
                                : `${u.name} suspended.`
                            )
                          }
                          className={`btn btn-xs rounded-lg ${
                            u.status === "suspended"
                              ? "bg-teal-600 text-white border-none"
                              : "btn-ghost text-rose-600"
                          }`}
                        >
                          {u.status === "suspended" ? "Activate" : "Suspend"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
