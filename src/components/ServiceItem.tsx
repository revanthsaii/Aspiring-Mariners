import React from "react";
import { ServiceItemInfo } from "@/types";

interface ServiceItemProps {
  item: ServiceItemInfo;
}

export function ServiceItem({ item }: ServiceItemProps) {
  return (
    <div className="flex flex-col p-6 sm:p-7 bg-white border border-brand-border rounded-card hover:border-brand-teal/50 transition-colors">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xs font-bold text-brand-teal tracking-widest uppercase bg-brand-offwhite px-2.5 py-1 rounded border border-brand-border">
          {item.number}
        </span>
        <h3 className="text-lg font-bold text-brand-navy leading-snug">
          {item.title}
        </h3>
      </div>
      <p className="text-[16.5px] text-brand-slate leading-relaxedBody mt-1">
        {item.description}
      </p>
    </div>
  );
}
