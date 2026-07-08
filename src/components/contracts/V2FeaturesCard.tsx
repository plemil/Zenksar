import React from "react";

// SVG icons inlined to avoid asset dependencies
const InfoIcon = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="6.5" cy="6.5" r="6" stroke="#94A3B8" />
    <text x="6.5" y="10" textAnchor="middle" fontSize="8" fill="#94A3B8" fontFamily="Figtree, sans-serif">i</text>
  </svg>
);

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.5 2.5L11.5 4.5L4.5 11.5H2.5V9.5L9.5 2.5Z" stroke="#64748B" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

const DeleteIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 3.5H12M5 3.5V2.5H9V3.5M5.5 6V10.5M8.5 6V10.5M3.5 3.5L4 11.5H10L10.5 3.5H3.5Z" stroke="#64748B" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 5L6 9L10 5" stroke="#94A3B8" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="9" height="8" viewBox="0 0 9 8" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 1.5L5.5 4L2 6.5" stroke="#64748B" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

interface VersionBadgeProps {
  count: number;
}

function VersionBadge({ count }: VersionBadgeProps) {
  return (
    <button className="flex items-center gap-[2px] group">
      <span className="border-b border-dashed border-slate-400 py-[2px] text-[12px] text-slate-400 font-normal leading-[12px]">
        {count} versions
      </span>
      <span className="rotate-180">
        <ChevronDownIcon />
      </span>
    </button>
  );
}

interface FieldProps {
  label: string;
  versions?: number;
  accentBar?: boolean;
  children: React.ReactNode;
}

function Field({ label, versions, accentBar = false, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-[6px] items-start min-w-0 flex-1">
      <div className="flex gap-[12px] items-start shrink-0">
        <div className="flex gap-[5px] items-center shrink-0">
          {accentBar && (
            <div className="w-[2px] h-[18px] rounded-[2px] bg-[#C7C8FE] shrink-0" />
          )}
          <span className="text-[12px] text-slate-500 font-normal leading-[12px] whitespace-nowrap">
            {label}
          </span>
        </div>
        {versions !== undefined && <VersionBadge count={versions} />}
      </div>
      <div className="flex flex-col items-start max-w-[246px] overflow-hidden shrink-0">
        {children}
      </div>
    </div>
  );
}

interface V2FeaturesCardProps {
  /** Product/feature name */
  name?: string;
  perUnitPrice?: string;
  perUnitVersions?: number;
  quantityIncluded?: string;
  quantityVersions?: number;
  billingCadence?: string;
  billingVersions?: number;
  discountAmount?: string;
  discountLabel?: string;
  discountExtra?: string;
  discountVersions?: number;
  minimumCommitmentAmount?: string;
  minimumCommitmentUnits?: string;
  onEdit?: () => void;
  onDelete?: () => void;
  onViewTimelines?: () => void;
}

export function V2FeaturesCard({
  name = "API Calls",
  perUnitPrice = "$1.00",
  perUnitVersions = 3,
  quantityIncluded = "10 units",
  quantityVersions = 2,
  billingCadence = "Postpaid - Every Month",
  billingVersions = 2,
  discountAmount = "$10/month",
  discountLabel = "Partner Discount",
  discountExtra = "$25/month",
  discountVersions = 2,
  minimumCommitmentAmount = "$1000/year",
  minimumCommitmentUnits = "125 units/month",
  onEdit,
  onDelete,
  onViewTimelines,
}: V2FeaturesCardProps) {
  return (
    <div className="relative bg-white rounded-[16px] px-[24px] py-[16px] w-full">
      {/* Border overlay */}
      <div className="absolute inset-[-1px] rounded-[17px] border border-slate-200 pointer-events-none" />

      <div className="flex flex-col gap-[12px] items-start w-full">
        {/* Header + fields */}
        <div className="flex flex-col gap-[24px] items-start w-full">
          {/* Title row */}
          <div className="flex flex-col items-start w-full">
            <div className="flex items-center justify-between w-full">
              {/* Left: name + info icon */}
              <div className="flex gap-[4px] items-center">
                <span className="text-[14px] font-semibold text-slate-800 leading-[14px] whitespace-nowrap">
                  {name}
                </span>
                <div className="pl-[4px] flex items-center">
                  <InfoIcon />
                </div>
              </div>

              {/* Right: edit + delete (hidden by default, shown on hover) */}
              <div className="flex gap-[4px] items-center opacity-0 group-hover:opacity-100">
                <button
                  onClick={onEdit}
                  className="flex items-center justify-center rounded-[4px] size-[24px] hover:bg-slate-100 transition-colors"
                  aria-label="Edit product"
                >
                  <EditIcon />
                </button>
                <button
                  onClick={onDelete}
                  className="flex items-center justify-center rounded-[4px] size-[24px] hover:bg-slate-100 transition-colors"
                  aria-label="Delete product"
                >
                  <DeleteIcon />
                </button>
              </div>
            </div>
          </div>

          {/* Row 1: Per Unit Price | Quantity Included | Billing Cadence */}
          <div className="flex items-start overflow-hidden w-full">
            <div className="flex flex-1 gap-[16px] items-center min-w-0">
              <Field label="Per Unit Price" versions={perUnitVersions} accentBar>
                <span className="text-[14px] font-medium text-slate-800 leading-[16px] whitespace-nowrap">
                  {perUnitPrice}
                </span>
              </Field>

              <Field label="Quantity Included" versions={quantityVersions} accentBar>
                <span className="text-[14px] font-medium text-slate-800 leading-[16px] whitespace-nowrap">
                  {quantityIncluded}
                </span>
              </Field>

              <Field label="Billing Cadence" versions={billingVersions} accentBar>
                <span className="text-[14px] font-medium text-slate-800 leading-[16px]">
                  {billingCadence}
                </span>
              </Field>
            </div>
          </div>

          {/* Row 2: Discount | Minimum Commitment */}
          <div className="flex gap-[16px] items-start w-full">
            {/* Discount */}
            <div className="flex flex-1 flex-col gap-[4px] items-start justify-center min-w-0">
              <div className="flex gap-[12px] items-start shrink-0">
                <div className="flex items-center py-[2px]">
                  <span className="text-[12px] text-slate-500 font-normal leading-[12px] whitespace-nowrap">
                    Discount
                  </span>
                </div>
                <VersionBadge count={discountVersions} />
              </div>
              <div className="flex gap-[4px] items-center whitespace-nowrap text-[12px]">
                <span className="font-medium text-slate-800 leading-normal">{discountAmount}</span>
                <span className="font-normal text-slate-500 leading-[12px]">{discountLabel}</span>
              </div>
              <div className="flex items-center">
                <span className="text-[12px] font-medium text-slate-800 leading-normal whitespace-nowrap">
                  {discountExtra}
                </span>
              </div>
            </div>

            {/* Minimum Commitment */}
            <div className="flex flex-1 flex-col gap-[4px] items-start justify-center min-w-0">
              <div className="flex gap-[12px] h-[16px] items-center shrink-0">
                <span className="text-[12px] text-slate-500 font-normal leading-[12px] whitespace-nowrap">
                  Minimum Commitment
                </span>
              </div>
              <div className="flex gap-[4px] items-center">
                <span className="text-[12px] font-medium text-slate-800 leading-normal whitespace-nowrap">
                  {minimumCommitmentAmount}
                </span>
              </div>
              <div className="flex items-center">
                <span className="text-[12px] font-medium text-slate-800 leading-normal whitespace-nowrap">
                  {minimumCommitmentUnits}
                </span>
              </div>
            </div>

            {/* Empty third column spacer (matches Figma layout) */}
            <div className="flex-1 min-w-0 h-[60px]" />
          </div>
        </div>

        {/* View Timelines */}
        <div className="flex flex-col items-start pt-[6px] w-full">
          <button
            onClick={onViewTimelines}
            className="flex gap-[7.5px] h-[17px] items-center text-slate-500 hover:text-slate-700 transition-colors"
          >
            <ChevronRightIcon />
            <span className="text-[12px] font-normal leading-[16px]">View Timelines</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default V2FeaturesCard;
