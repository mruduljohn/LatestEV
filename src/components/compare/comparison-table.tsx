import { specSections } from "@/lib/constants/spec-sections";
import type { Vehicle } from "@/lib/queries/vehicles";
import ComparisonSection from "./comparison-section";

interface ComparisonTableProps {
  car1: Vehicle;
  car2?: Vehicle | null;
}

function CarHeader({ car }: { car: Vehicle }) {
  return (
    <div className="text-center">
      <div className="w-full h-36 sm:h-48 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl mb-4 flex items-center justify-center overflow-hidden">
        {car.image_url ? (
          <img
            src={car.image_url}
            alt={`${car.brand} ${car.model}`}
            className="max-h-28 sm:max-h-40 w-auto object-contain"
          />
        ) : (
          <div className="text-slate-300 text-sm font-medium">
            {car.brand} {car.model}
          </div>
        )}
      </div>
      <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
        {car.brand} {car.model}
      </h3>
      {car.variant && (
        <p className="text-xs sm:text-sm text-slate-400">{car.variant}</p>
      )}
      {car.ex_showroom_price_lakhs && (
        <p className="text-base sm:text-lg font-bold text-green-600 mt-1">
          &#8377;{car.ex_showroom_price_lakhs}L
        </p>
      )}
    </div>
  );
}

export default function ComparisonTable({
  car1,
  car2 = null,
}: ComparisonTableProps) {
  const isSingleMode = !car2;

  return (
    <div>
      {/* Car headers */}
      <div
        className={
          isSingleMode
            ? "max-w-sm mx-auto mb-10"
            : "grid grid-cols-2 gap-4 sm:gap-6 mb-10"
        }
      >
        <CarHeader car={car1} />
        {car2 && <CarHeader car={car2} />}
      </div>

      {/* Sticky mobile car labels for dual mode */}
      {!isSingleMode && (
        <div className="sm:hidden sticky top-16 z-10 grid grid-cols-2 gap-3 bg-white/90 backdrop-blur-sm border-b border-slate-100 py-2 px-1 -mx-6 px-6 mb-4">
          <div className="text-xs font-semibold text-slate-900 truncate">
            {car1.brand} {car1.model}
          </div>
          <div className="text-xs font-semibold text-slate-900 truncate text-right">
            {car2.brand} {car2.model}
          </div>
        </div>
      )}

      {/* Spec sections */}
      {specSections.map((section, i) => (
        <ComparisonSection
          key={section.title}
          section={section}
          car1={car1}
          car2={car2}
          defaultOpen={i < 5}
        />
      ))}
    </div>
  );
}
