'use client';

import React from 'react';
import { ShieldCheck, BadgeCheck, Stethoscope, MapPin } from 'lucide-react';

const trustItems = [
  {
    icon: ShieldCheck,
    iconBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
    label: 'DHA licence no.',
    value: '6676790',
    sub: 'Licensed by Dubai Health Authority',
  },
  {
    icon: BadgeCheck,
    iconBg: 'bg-sky-50 text-[#004b93] border-sky-200/70',
    label: 'Trade licence no.',
    value: '1496285',
    sub: 'Registered Community Pharmacy, Dubai',
  },
  {
    icon: Stethoscope,
    iconBg: 'bg-indigo-50 text-[#002b5c] border-indigo-200/70',
    label: 'Pharmacist Verified',
    value: 'Every Prescription',
    sub: 'Checked before we dispense it',
  },
  {
    icon: MapPin,
    iconBg: 'bg-teal-50 text-teal-700 border-teal-200/70',
    label: 'Warsan First, Dubai',
    value: 'Building P-15, France Cluster',
    sub: 'Walk-in, Call or WhatsApp Order',
  },
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Pharmacy Licensing and Trust Details"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-2"
    >
      <div className="relative overflow-hidden rounded-2xl border border-[#002b5c]/10 bg-gradient-to-r from-[#f4f8fc] via-white to-[#f1faf6] shadow-sm">
        {/* Subtle top accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-[#002b5c] via-[#004b93] to-[#31a56d]" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-200/70">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`flex items-center gap-3.5 px-5 py-4 transition-colors hover:bg-white/80 ${
                  idx === 1 ? 'sm:border-l sm:border-slate-200/70 lg:border-l-0' : ''
                } ${
                  idx >= 2 ? 'sm:border-t sm:border-slate-200/70 lg:border-t-0' : ''
                } ${
                  idx === 3 ? 'sm:border-l sm:border-slate-200/70 lg:border-l-0' : ''
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 shadow-xs ${item.iconBg}`}
                >
                  <Icon className="w-5 h-5" strokeWidth={2.2} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 leading-tight">
                    {item.label}
                  </p>
                  <p className="text-[14px] font-extrabold text-[#002b5c] leading-snug tracking-tight mt-0.5">
                    {item.value}
                  </p>
                  <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                    {item.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
