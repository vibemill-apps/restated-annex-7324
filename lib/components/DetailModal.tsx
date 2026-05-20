'use client';

import type { IpoRecord } from '@/lib/data';

interface Props {
  record: IpoRecord | null;
  onClose: () => void;
}

export function DetailModal({ record, onClose }: Props) {
  if (!record) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" onClick={onClose}>
      <div
        className="bg-gray-900 border border-green-700 rounded-lg p-6 max-w-md w-full mx-4 shadow-2xl font-mono"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg text-green-300 font-bold">{record.name}</h2>
          <button onClick={onClose} className="text-green-500 hover:text-green-300 text-xl leading-none">&times;</button>
        </div>
        <div className="space-y-2 text-sm text-green-200">
          <div className="flex justify-between"><span className="text-green-500">Status</span><span>{record.status}</span></div>
          <div className="flex justify-between"><span className="text-green-500">Valuation</span><span>${(record.valuation / 1e12).toFixed(2)}T</span></div>
          <div className="flex justify-between"><span className="text-green-500">Raise Range</span><span>${(record.raiseLow / 1e9).toFixed(0)}B – ${(record.raiseHigh / 1e9).toFixed(0)}B</span></div>
          <div className="flex justify-between"><span className="text-green-500">Revenue</span><span>${(record.revenue / 1e9).toFixed(1)}B</span></div>
          <div className="flex justify-between"><span className="text-green-500">Profit</span><span className={record.profit >= 0 ? 'text-green-300' : 'text-red-400'}>{record.profit >= 0 ? '+' : ''}${(record.profit / 1e9).toFixed(1)}B</span></div>
          <div className="flex justify-between"><span className="text-green-500">Date Filed</span><span>{record.date}</span></div>
          <div className="flex justify-between"><span className="text-green-500">Source</span><span>{record.source}</span></div>
        </div>
        <p className="mt-4 text-xs text-green-600 italic">
          Click outside to close.
        </p>
      </div>
    </div>
  );
}
