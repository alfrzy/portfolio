'use client';

import React, { HTMLAttributes } from 'react';

interface StatCardProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string | number;
  icon?: string;
}

export default function StatCard({
  label,
  value,
  icon,
  className = '',
  ...props
}: StatCardProps) {
  return (
    <div
      className={`rounded-lg bg-cream p-6 text-center transition-all duration-500 hover:shadow-lg hover:scale-105 hover:-translate-y-2 cursor-default ${className}`}
      {...props}
    >
      {icon && <i className={`${icon} text-2xl text-brand mb-3 block transition-all duration-300`}></i>}
      <p className="text-zinc text-sm font-medium mb-1">{label}</p>
      <p className="text-2xl font-bold text-midnight">{value}</p>
    </div>
  );
}
