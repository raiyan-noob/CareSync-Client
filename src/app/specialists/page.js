"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import { apiRequest } from "@/lib/api";
import DoctorCard from "@/components/specialists/DoctorCard";
import { AmbientBackground, FadeInUp, StaggerContainer, StaggerItem } from "@/components/common/MotionPrimitives";

function SpecialistsContent() {
  const searchParams = useSearchParams();

  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    department: searchParams.get("department") || "all",
    location: searchParams.get("location") || "all",
    minFee: "",
    maxFee: "",
    sort: "rating",
    page: 1,
  });

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    totalPages: 1,
  });

  // Load departments once
  useEffect(() => {
    apiRequest("/departments")
      .then((res) => setDepartments(res.departments || []))
      .catch(() => {});
  }, []);

  // Fetch filtered & paginated doctors whenever filters change
  useEffect(() => {
    let active = true;
    setLoading(true);

    const params = new URLSearchParams();
    if (filters.search.trim()) params.set("search", filters.search.trim());
    if (filters.department && filters.department !== "all") params.set("department", filters.department);
    if (filters.location && filters.location !== "all") params.set("location", filters.location);
    if (filters.minFee !== "") params.set("minFee", filters.minFee);
    if (filters.maxFee !== "") params.set("maxFee", filters.maxFee);
    params.set("sort", filters.sort);
    params.set("page", String(filters.page));
    params.set("limit", "6");

    apiRequest(`/doctors?${params.toString()}`)
      .then((res) => {
        if (!active) return;
        setDoctors(res.doctors || []);
        setPagination(res.pagination || { total: 0, page: 1, totalPages: 1 });
        if (res.locations?.length) setLocations(res.locations);
      })
      .catch((err) => console.error("Failed to fetch doctors:", err))
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [filters]);

  function updateFilter(key, value) {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: key === "page" ? value : 1,
    }));
  }

  function resetFilters() {
    setFilters({
      search: "",
      department: "all",
      location: "all",
      minFee: "",
      maxFee: "",
      sort: "rating",
      page: 1,
    });
  }

  return (
    <div className="relative overflow-hidden">
      <AmbientBackground variant="page" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Header */}
        <FadeInUp className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
              Verified Specialist Directory
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">Find Your Medical Specialist</h1>
            <p className="text-sm text-base-content/70 mt-1">
              Filter verified doctors by department, location, and consultation fee with instant booking.
            </p>
          </div>
          <div className="text-sm font-medium text-base-content/70">
            Showing <span className="font-bold text-base-content">{doctors.length}</span> of{" "}
            <span className="font-bold text-teal-600">{pagination.total}</span> verified specialists
          </div>
        </FadeInUp>

        {/* Filter Bar */}
        <div className="glass-surface border border-base-300 rounded-2xl p-5 shadow-md space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-teal-600" />
            Search & Filter Specialists
          </h2>
          <button
            type="button"
            onClick={resetFilters}
            className="btn btn-ghost btn-xs text-teal-600 gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          {/* Search Input */}
          <div className="lg:col-span-2 input input-bordered flex items-center gap-2 rounded-xl">
            <Search className="w-4 h-4 text-base-content/50 shrink-0" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => updateFilter("search", e.target.value)}
              placeholder="Doctor, clinic, or condition..."
              className="grow text-sm"
            />
          </div>

          {/* Department */}
          <select
            value={filters.department}
            onChange={(e) => updateFilter("department", e.target.value)}
            className="select select-bordered rounded-xl text-sm"
          >
            <option value="all">All Departments</option>
            {departments.map((d) => (
              <option key={d._id} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>

          {/* Location */}
          <select
            value={filters.location}
            onChange={(e) => updateFilter("location", e.target.value)}
            className="select select-bordered rounded-xl text-sm"
          >
            <option value="all">All Cities</option>
            {locations.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>

          {/* Fee Range */}
          <div className="flex gap-2">
            <input
              type="number"
              min="0"
              placeholder="Min $"
              value={filters.minFee}
              onChange={(e) => updateFilter("minFee", e.target.value)}
              className="input input-bordered rounded-xl text-sm w-1/2"
            />
            <input
              type="number"
              min="0"
              placeholder="Max $"
              value={filters.maxFee}
              onChange={(e) => updateFilter("maxFee", e.target.value)}
              className="input input-bordered rounded-xl text-sm w-1/2"
            />
          </div>

          {/* Sort */}
          <select
            value={filters.sort}
            onChange={(e) => updateFilter("sort", e.target.value)}
            className="select select-bordered rounded-xl text-sm"
          >
            <option value="rating">Top Rated</option>
            <option value="fee_asc">Fee: Low to High</option>
            <option value="fee_desc">Fee: High to Low</option>
            <option value="experience">Most Experienced</option>
          </select>
        </div>
      </div>

      {/* Results Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="skeleton h-64 rounded-2xl" />
          ))}
        </div>
      ) : doctors.length === 0 ? (
        <div className="bg-base-100 border border-base-300 rounded-2xl p-12 text-center space-y-3">
          <p className="text-lg font-bold">No matching specialists found</p>
          <p className="text-sm text-base-content/70">
            Try clearing your price range or selecting a different department or city.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn btn-sm bg-teal-600 hover:bg-teal-700 text-white border-none rounded-xl"
          >
            Show All Specialists
          </button>
        </div>
      ) : (
        <>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map((doctor) => (
              <StaggerItem key={doctor._id} className="h-full">
                <DoctorCard doctor={doctor} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Server-Side Pagination Controls */}
          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-4">
              <button
                type="button"
                disabled={pagination.page <= 1}
                onClick={() => updateFilter("page", pagination.page - 1)}
                className="btn btn-sm btn-outline rounded-xl"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>
              <span className="text-sm font-semibold">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                type="button"
                disabled={pagination.page >= pagination.totalPages}
                onClick={() => updateFilter("page", pagination.page + 1)}
                className="btn btn-sm btn-outline rounded-xl"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </>
      )}
      </div>
    </div>
  );
}

export default function SpecialistsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <span className="loading loading-spinner loading-lg text-teal-600" />
        </div>
      }
    >
      <SpecialistsContent />
    </Suspense>
  );
}
