"use client"

import React, { useMemo, useState } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

export const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const;

const MONTH_MAP: Record<string, number> = {
  jan: 0, january: 0,
  feb: 1, february: 1,
  mar: 2, march: 2,
  apr: 3, april: 3,
  may: 4,
  jun: 5, june: 5,
  jul: 6, july: 6,
  aug: 7, august: 7,
  sep: 8, sept: 8, september: 8,
  oct: 9, october: 9,
  nov: 10, november: 10,
  dec: 11, december: 11,
};

export function parseDateCoverage(dateStr?: string): {
  years: string[];
  monthsByYear: Record<string, number[]>;
} {
  if (!dateStr) return { years: [], monthsByYear: {} };
  const years = Array.from(new Set(dateStr.match(/\b20\d{2}\b/g) ?? []));
  if (years.length === 0) return { years: [], monthsByYear: {} };

  const monthMatches = Array.from(
    dateStr
      .toLowerCase()
      .matchAll(/\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t|tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\b/g)
  ).map((m) => MONTH_MAP[m[1]]);

  const months: number[] = [];
  if (monthMatches.length === 1) {
    months.push(monthMatches[0]);
  } else if (monthMatches.length >= 2 && years.length === 1) {
    const start = monthMatches[0];
    const end = monthMatches[monthMatches.length - 1];
    for (let m = start; m <= end; m++) {
      months.push(m);
    }
  } else if (monthMatches.length >= 2) {
    monthMatches.forEach((m) => {
      if (!months.includes(m)) months.push(m);
    });
  }

  const monthsByYear: Record<string, number[]> = {};
  years.forEach((y) => {
    monthsByYear[y] = months;
  });
  return { years, monthsByYear };
}

export function matchesDateFilter(
  dateStr: string | undefined,
  activeYear: string,
  activeMonth: number | 'All'
): boolean {
  if (activeYear === 'All') return true;
  const { years, monthsByYear } = parseDateCoverage(dateStr);
  if (!years.includes(activeYear)) return false;
  if (activeMonth === 'All') return true;
  return (monthsByYear[activeYear] ?? []).includes(activeMonth);
}

interface DateFilterPopoverProps {
  dates: (string | undefined)[];
  activeYear: string;
  activeMonth: number | 'All';
  onYearChange: (year: string) => void;
  onMonthChange: (month: number | 'All') => void;
  triggerClassName?: string;
}

export const DateFilterPopover: React.FC<DateFilterPopoverProps> = ({
  dates,
  activeYear,
  activeMonth,
  onYearChange,
  onMonthChange,
  triggerClassName,
}) => {
  const [open, setOpen] = useState(false);

  const yearOptions = useMemo(() => {
    const years = new Set<string>();
    for (const d of dates) {
      const { years: itemYears } = parseDateCoverage(d);
      itemYears.forEach((y) => years.add(y));
    }
    return Array.from(years).sort((a, b) => Number(b) - Number(a));
  }, [dates]);

  const availableMonthsForYear = useMemo(() => {
    if (activeYear === 'All') return new Set<number>();
    const months = new Set<number>();
    for (const d of dates) {
      const { monthsByYear } = parseDateCoverage(d);
      (monthsByYear[activeYear] ?? []).forEach((m) => months.add(m));
    }
    return months;
  }, [dates, activeYear]);

  const activeDateLabel =
    activeYear === 'All'
      ? 'All'
      : activeMonth === 'All'
        ? activeYear
        : `${MONTH_NAMES[activeMonth]} ${activeYear}`;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className={cn(
            'h-12 min-h-[48px] px-5 rounded-xl border-border bg-background hover:bg-white/5 text-white font-headline font-bold uppercase tracking-wider text-[11px] flex gap-2.5 min-w-[175px] flex-1 shrink-0',
            triggerClassName
          )}
        >
          <Calendar className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
          <span>Date: {activeDateLabel}</span>
          <ChevronDown className="w-4 h-4 opacity-60 ml-auto shrink-0" aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-[290px] bg-card border-border rounded-2xl p-4 z-50 shadow-xl"
      >
        <div className="space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-headline font-bold uppercase tracking-wider text-zinc-400">
              Select Year &amp; Month
            </span>
            {activeYear !== 'All' && (
              <button
                type="button"
                onClick={() => {
                  onYearChange('All');
                  onMonthChange('All');
                  setOpen(false);
                }}
                className="text-[11px] font-bold uppercase tracking-wider text-primary hover:underline"
              >
                All Dates
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                onYearChange('All');
                onMonthChange('All');
              }}
              className={cn(
                'px-3 py-1.5 rounded-lg text-[11px] font-headline font-bold uppercase tracking-wider transition-colors border',
                activeYear === 'All'
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background text-zinc-300 border-border hover:bg-white/5'
              )}
            >
              All
            </button>
            {yearOptions.map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => {
                  onYearChange(yr);
                  onMonthChange('All');
                }}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-[11px] font-headline font-bold uppercase tracking-wider transition-colors border',
                  activeYear === yr
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background text-zinc-300 border-border hover:bg-white/5'
                )}
              >
                {yr}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-border/60">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                {activeYear === 'All' ? 'Pick a year first' : `Month in ${activeYear}`}
              </span>
              {activeYear !== 'All' && activeMonth !== 'All' && (
                <button
                  type="button"
                  onClick={() => onMonthChange('All')}
                  className="text-[10px] font-bold uppercase tracking-wider text-primary hover:underline"
                >
                  All Months
                </button>
              )}
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {MONTH_NAMES.map((mName, idx) => {
                const isSelected = activeYear !== 'All' && activeMonth === idx;
                const hasItems = activeYear !== 'All' && availableMonthsForYear.has(idx);
                const isDisabled = activeYear === 'All';

                return (
                  <button
                    key={mName}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => {
                      onMonthChange(activeMonth === idx ? 'All' : idx);
                      setOpen(false);
                    }}
                    className={cn(
                      'py-2 rounded-lg text-[11px] font-headline font-bold uppercase tracking-wider transition-colors border',
                      isSelected
                        ? 'bg-primary text-primary-foreground border-primary'
                        : isDisabled
                          ? 'bg-background/40 text-zinc-600 border-border/40 cursor-not-allowed'
                          : hasItems
                            ? 'bg-background text-white border-border hover:border-primary/50 hover:bg-primary/10'
                            : 'bg-background/50 text-zinc-500 border-border/50 hover:bg-white/5'
                    )}
                  >
                    {mName}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};
