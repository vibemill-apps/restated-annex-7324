export interface IpoRecord {
  id: string;
  name: string;
  status: string;
  valuation: number;
  raiseLow: number;
  raiseHigh: number;
  revenue: number;
  profit: number;
  date: string;
  source: string;
}

export const records: IpoRecord[] = [
  {
    id: '1',
    name: 'SpaceX (Main IPO)',
    status: 'Filed (Confidential)',
    valuation: 1.75e12,
    raiseLow: 40e9,
    raiseHigh: 80e9,
    revenue: 15.5e9,
    profit: 8e9,
    date: '2026-04-01',
    source: 'Yahoo Finance',
  },
  {
    id: '2',
    name: 'SpaceX (AI Spin-off)',
    status: 'Filed (Confidential)',
    valuation: 1.2e12,
    raiseLow: 30e9,
    raiseHigh: 50e9,
    revenue: 4e9,
    profit: 1.5e9,
    date: '2026-04-15',
    source: 'Reuters',
  },
  {
    id: '3',
    name: 'SpaceX (Starlink Division)',
    status: 'Rumored',
    valuation: 800e9,
    raiseLow: 20e9,
    raiseHigh: 35e9,
    revenue: 3.2e9,
    profit: 600e6,
    date: '2026-05-01',
    source: 'CNBC',
  },
  {
    id: '4',
    name: 'SpaceX (Mars Mission SPAC)',
    status: 'Speculative',
    valuation: 500e9,
    raiseLow: 10e9,
    raiseHigh: 25e9,
    revenue: 0,
    profit: -500e6,
    date: '2026-06-01',
    source: 'WSJ',
  },
  {
    id: '5',
    name: 'SpaceX (Government Contracts)',
    status: 'Filed (Confidential)',
    valuation: 1.4e12,
    raiseLow: 35e9,
    raiseHigh: 60e9,
    revenue: 10e9,
    profit: 5e9,
    date: '2026-04-01',
    source: 'Axios',
  },
  {
    id: '6',
    name: 'SpaceX (Global Launch Services)',
    status: 'Pre-IPO Round',
    valuation: 600e9,
    raiseLow: 15e9,
    raiseHigh: 30e9,
    revenue: 6e9,
    profit: 2e9,
    date: '2026-03-15',
    source: 'Bloomberg',
  },
  {
    id: '7',
    name: 'SpaceX (Satellite Broadband)',
    status: 'Filed (Public)',
    valuation: 900e9,
    raiseLow: 25e9,
    raiseHigh: 45e9,
    revenue: 5e9,
    profit: 1e9,
    date: '2026-04-20',
    source: 'NPR',
  },
  {
    id: '8',
    name: 'SpaceX (Human Spaceflight)',
    status: 'Speculative',
    valuation: 400e9,
    raiseLow: 8e9,
    raiseHigh: 15e9,
    revenue: 1.5e9,
    profit: 200e6,
    date: '2026-05-20',
    source: 'CBS News',
  },
  {
    id: '9',
    name: 'SpaceX (Defense Technology)',
    status: 'Filed (Confidential)',
    valuation: 1.1e12,
    raiseLow: 30e9,
    raiseHigh: 55e9,
    revenue: 7e9,
    profit: 3.2e9,
    date: '2026-04-01',
    source: 'NYT',
  },
  {
    id: '10',
    name: 'SpaceX (Musk AI Integration)',
    status: 'Rumored',
    valuation: 1.6e12,
    raiseLow: 45e9,
    raiseHigh: 75e9,
    revenue: 2e9,
    profit: -200e6,
    date: '2026-05-10',
    source: 'Motley Fool',
  },
];
// adjust
// adjust
// recheck this
