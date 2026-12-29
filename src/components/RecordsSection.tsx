import { useMemo, useState } from 'react';
import { ArrowDownUp } from 'lucide-react';
import { ALL_TIME_RECORDS } from '../data/cricketData';

type FormatFilter = 'All' | 'Test' | 'ODI' | 'T20I';
type CategoryFilter = 'All' | 'Batting' | 'Bowling';
type SortKey = 'player' | 'numericValue' | 'format';

export function RecordsSection() {
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('All');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const [sortKey, setSortKey] = useState<SortKey>('numericValue');
  const [sortAsc, setSortAsc] = useState(false);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(key === 'player' || key === 'format');
    }
  };

  const filteredRecords = useMemo(() => {
    const subset = ALL_TIME_RECORDS.filter((row) => {
      const matchesFormat = formatFilter === 'All' || row.format === formatFilter;
      const matchesCategory = categoryFilter === 'All' || row.category === categoryFilter;
      return matchesFormat && matchesCategory;
    });

    return [...subset].sort((a, b) => {
      let comparison = 0;
      if (sortKey === 'numericValue') {
        comparison = a.numericValue - b.numericValue;
      } else if (sortKey === 'player') {
        comparison = a.player.localeCompare(b.player);
      } else {
        comparison = a.format.localeCompare(b.format);
      }
      return sortAsc ? comparison : -comparison;
    });
  }, [formatFilter, categoryFilter, sortKey, sortAsc]);

  return (
    <section
      id="records"
      className="py-20 md:py-28 bg-surface border-b border-rule scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-rule">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-ink-muted mb-3">
              04. Statistical Ledger
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-ink">
              Enduring benchmarks of international cricket
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Filter records by format"
              className="inline-flex items-center p-1 bg-canvas border border-rule"
            >
              {(['All', 'Test', 'ODI', 'T20I'] as FormatFilter[]).map((fmt) => {
                const isActive = formatFilter === fmt;
                return (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFormatFilter(fmt)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-surface text-ink shadow-xs'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {fmt}
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label="Filter records by discipline"
              className="inline-flex items-center p-1 bg-canvas border border-rule"
            >
              {(['All', 'Batting', 'Bowling'] as CategoryFilter[]).map((cat) => {
                const isActive = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-surface text-ink shadow-xs'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Broadsheet Records Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-rule-strong text-xs uppercase tracking-wider text-ink-muted">
                <th className="py-4 pr-4 font-medium">
                  <button
                    type="button"
                    onClick={() => handleSort('format')}
                    className="inline-flex items-center gap-1.5 hover:text-ink cursor-pointer"
                  >
                    Format
                    <ArrowDownUp className="w-3 h-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="py-4 px-4 font-medium">Record</th>
                <th className="py-4 px-4 font-medium">
                  <button
                    type="button"
                    onClick={() => handleSort('player')}
                    className="inline-flex items-center gap-1.5 hover:text-ink cursor-pointer"
                  >
                    Player
                    <ArrowDownUp className="w-3 h-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="py-4 px-4 font-medium">Span / Year</th>
                <th className="py-4 pl-4 font-medium text-right">
                  <button
                    type="button"
                    onClick={() => handleSort('numericValue')}
                    className="inline-flex items-center gap-1.5 hover:text-ink cursor-pointer"
                  >
                    Mark
                    <ArrowDownUp className="w-3 h-3" aria-hidden="true" />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule text-sm">
              {filteredRecords.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-canvas/70 transition-colors duration-100"
                >
                  <td className="py-4 pr-4 whitespace-nowrap text-ink-secondary">
                    <span>{row.format}</span>
                    <span className="text-ink-muted mx-1.5" aria-hidden="true">·</span>
                    <span className="text-xs text-ink-muted">{row.category}</span>
                  </td>
                  <td className="py-4 px-4 text-ink font-medium">{row.achievement}</td>
                  <td className="py-4 px-4 text-ink">
                    {row.player}
                    <span className="text-xs text-ink-muted ml-2">{row.country}</span>
                  </td>
                  <td className="py-4 px-4 font-mono text-xs text-ink-muted tabular-nums whitespace-nowrap">
                    {row.year}
                  </td>
                  <td className="py-4 pl-4 text-right whitespace-nowrap">
                    <span className="font-mono text-base font-medium text-ink tabular-nums">
                      {row.displayValue}
                    </span>
                    <span className="text-xs text-ink-muted ml-2">{row.statLabel}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-xs text-ink-muted">
          Showing <span className="font-mono tabular-nums text-ink">{filteredRecords.length}</span> verified international benchmark records. Click any underlined column heading to sort.
        </p>
      </div>
    </section>
  );
}
