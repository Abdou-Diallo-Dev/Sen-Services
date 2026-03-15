import React from 'react';

type ServiceCardProps = {
  title: string;
  description: string;
  priceFrom: number;
};

export function ServiceCard({ title, description, priceFrom }: ServiceCardProps) {
  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
      <h3 className="text-lg font-semibold text-brand-deep">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
      <p className="mt-4 text-brand-terracotta font-medium">À partir de {priceFrom.toLocaleString()} FCFA</p>
    </article>
  );
}
