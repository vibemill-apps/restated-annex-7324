'use client';

import { useState, useMemo } from 'react';
import { records, type IpoRecord } from '@/lib/data';
import { FilterBar } from '@/lib/components/FilterBar';
import { SortableTable } from '@/lib/components/SortableTable';
import { DetailModal } from '@/lib/components/DetailModal';

type SortKey = keyof IpoRecord;

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortKey, setSortKey] = useState<SortKey>('valuation');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [selectedRecord, setSelectedRecord] = useState<IpoRecord | null>(null);

  const handleSort = (key: SortKey) => {
    if (key === sortKey) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const filtered = useMemo(() => {
    return records
      .filter((r) => {
        const matchSearch = search === '' || r.name.toLowerCase().includes(search.toLowerCase());
        const matchStatus = statusFilter === 'all' || r.status === statusFilter;
        // categoryFilter is decorative; use a simple check on name for demo
        let matchCategory = true;
        if (categoryFilter === 'IPO') matchCategory = r.name.includes('IPO') || r.name.includes('Main');
        else if (categoryFilter === 'SPAC') matchCategory = r.name.includes('SPAC');
        else if (categoryFilter === 'Spin-off') matchCategory = r.name.includes('Spin-off') || r.name.includes('Starlink') || r.name.includes('AI');
        return matchSearch && matchStatus && matchCategory;
      })
      .sort((a, b) => {
        const aVal = a[sortKey];
        const bVal = b[sortKey];
        if (typeof aVal === 'string' && typeof bVal === 'string') {
          return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
        }
        const aNum = Number(aVal) || 0;
        const bNum = Number(bVal) || 0;
        return sortDir === 'asc' ? aNum - bNum : bNum - aNum;
      });
  }, [search, statusFilter, categoryFilter, sortKey, sortDir]);

  return (
    <div className="min-h-screen bg-black text-green-400 p-4 font-mono">
      {/* Header */}
      <header className="mb-4 border-b border-green-800 pb-2">
        <h1 className="text-2xl font-bold text-green-300 tracking-wide">
          SpaceX IPO Tracker
        </h1>
        <div className="flex items-center gap-4 text-sm text-green-500 mt-1">
          <span>{filtered.length} record{filtered.length !== 1 ? 's' : ''}</span>
          <span>Last updated: 2026-05-20 14:30 UTC</span>
          <span className="text-xs italic">Source: SEC filing &amp; news reports</span>
        </div>
      </header>

      {/* Filter Bar */}
      <FilterBar
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
      />

      {/* Table */}
      <SortableTable
        records={filtered}
        sortKey={sortKey}
        sortDir={sortDir}
        onSort={handleSort}
        onSelect={setSelectedRecord}
      />

      {/* Detail Modal */}
      <DetailModal record={selectedRecord} onClose={() => setSelectedRecord(null)} />
    </div>
  );
}
// nudge
