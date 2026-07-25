import type { ReactNode } from 'react';

export function DashboardLayout({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 lg:h-full lg:min-h-0">
      <div className="lg:min-h-0 lg:overflow-y-auto">{left}</div>
      <div className="lg:min-h-0 lg:overflow-y-auto">{right}</div>
    </div>
  );
}
