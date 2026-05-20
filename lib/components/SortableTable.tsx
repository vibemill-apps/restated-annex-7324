'use client';

import type { IpoRecord } from '@/lib/data';

type SortKey = keyof IpoRecord;

type Props = {
  records: IpoRecord[];
  sortKey: SortKey;
  sortDir: 'asc' | 'desc';
  onSort: (key: SortKey) => void;
  onSelect: (r: IpoRecord) => void;
};

export function SortableTable({ records, sortKey, sortDir, onSort, onSelect }: Props) {
  const arrow = (key: SortKey) => {
    if (key !== sortKey) return '';
    return sortDir === 'asc' ? ' ▲' : ' ▼';
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs font-mono border-collapse">
        <thead>
          <tr className="border-b border-green-700 text-green-400 uppercase tracking-wider">
            <th className="px-2 py-1.5 text-left cursor-pointer hover:text-green-200" onClick={() => onSort('name')}>
              Name{arrow('name')}
            </th>
            <th className="px-2 py-1.5 text-left cursor-pointer hover:text-green-200" onClick={() => onSort('status')}>
              Status{arrow('status')}
            </th>
            <th className="px-2 py-1.5 text-right cursor-pointer hover:text-green-200" onClick={() => onSort('valuation')}>
              Valuation{arrow('valuation')}
            </th>
            <th className="px-2 py-1.5 text-right cursor-pointer hover:text-green-200" onClick={() => onSort('raiseLow')}>
              Raise Range (Low){arrow('raiseLow')}
            </th>
            <th className="px-2 py-1.5 text-right cursor-pointer hover:text-green-200" onClick={() => onSort('raiseHigh')}>
              Raise Range (High){arrow('raiseHigh')}
            </th>
            <th className="px-2 py-1.5 text-right cursor-pointer hover:text-green-200" onClick={() => onSort('revenue')}>
              Revenue{arrow('revenue')}
            </th>
            <th className="px-2 py-1.5 text-right cursor-pointer hover:text-green-200" onClick={() => onSort('profit')}>
              Profit{arrow('profit')}
            </th>
            <th className="px-2 py-1.5 text-left cursor-pointer hover:text-green-200" onClick={() => onSort('date')}>
              Date{arrow('date')}
            </th>
            <th className="px-2 py-1.5 text-left cursor-pointer hover:text-green-200" onClick={() => onSort('source')}>
              Source{arrow('source')}
            </th>
          </tr>
        </thead>
        <tbody>
          {records.map((r, i) => (
            <tr
              key={r.id}
              onClick={() => onSelect(r)}
              className={`border-b border-gray-800 cursor-pointer hover:bg-green-900/30 ${
                i % 2 === 0 ? 'bg-black' : 'bg-gray-900'
              }`}
            >
              <td className="px-2 py-1.5 text-green-300">{r.name}</td>
              <td className="px-2 py-1.5">
                <span
                  className={`inline-block px-1.5 py-0.5 rounded text-xs ${
                    r.status === 'Filed (Confidential)' || r.status === 'Filed (Public)'
                      ? 'bg-green-800 text-green-200'
                      : r.status === 'Rumored'
                      ? 'bg-yellow-800 text-yellow-200'
                      : r.status === 'Speculative'
                      ? 'bg-red-900 text-red-200'
                      : 'bg-blue-800 text-blue-200'
                  }`}
                >
                  {r.status}
                </span>
              </td>
              <td className="px-2 py-1.5 text-right text-green-200">${(r.valuation / 1e12).toFixed(2)}T</td>
              <td className="px-2 py-1.5 text-right text-green-200">${(r.raiseLow / 1e9).toFixed(0)}B</td>
              <td className="px-2 py-1.5 text-right text-green-200">${(r.raiseHigh / 1e9).toFixed(0)}B</td>
              <td className="px-2 py-1.5 text-right text-green-200">${(r.revenue / 1e9).toFixed(1)}B</td>
              <td className={`px-2 py-1.5 text-right ${r.profit >= 0 ? 'text-green-300' : 'text-red-400'}`}>
                {r.profit >= 0 ? '+' : ''}${(r.profit / 1e9).toFixed(1)}B
              </td>
              <td className="px-2 py-1.5 text-green-300">{r.date}</td>
              <td className="px-2 py-1.5 text-green-400">{r.source}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {records.length === 0 && (
        <p className="text-center text-green-600 py-8 font-mono">No matching records found.</p>
      )}
    </div>
  );
}
