import React from 'react';

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="mb-4">
      <h2 className="text-2xl font-bold">{title}</h2>
      {subtitle ? <p className="text-slate-600">{subtitle}</p> : null}
    </header>
  );
}
