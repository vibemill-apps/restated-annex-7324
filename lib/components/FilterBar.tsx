'use client';

interface FilterBarProps {
  search: string;
  setSearch: (v: string) => void;
  statusFilter: string;
  setStatusFilter: (v: string) => void;
  categoryFilter: string;
  setCategoryFilter: (v: string) => void;
}

export function FilterBar({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  categoryFilter,
  setCategoryFilter,
}: FilterBarProps) {
  return (
    <div className="flex items-center gap-4 mb-4 flex-wrap">
      <input
        type="text"
        placeholder="Search IPO name…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border border-gray-600 bg-black text-green-300 px-3 py-1.5 text-sm font-mono rounded focus:outline-none focus:border-green-500 w-64"
      />
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="border border-gray-600 bg-black text-green-300 px-3 py-1.5 text-sm font-mono rounded focus:outline-none focus:border-green-500"
      >
        <option value="all">All Status</option>
        <option value="Filed (Confidential)">Filed (Confidential)</option>
        <option value="Filed (Public)">Filed (Public)</option>
        <option value="Rumored">Rumored</option>
        <option value="Speculative">Speculative</option>
        <option value="Pre-IPO Round">Pre-IPO Round</option>
      </select>
      <select
        value={categoryFilter}
        onChange={(e) => setCategoryFilter(e.target.value)}
        className="border border-gray-600 bg-black text-green-300 px-3 py-1.5 text-sm font-mono rounded focus:outline-none focus:border-green-500"
      >
        <option value="all">All Category</option>
        <option value="IPO">IPO</option>
        <option value="SPAC">SPAC</option>
        <option value="Spin-off">Spin-off</option>
      </select>
    </div>
  );
}
