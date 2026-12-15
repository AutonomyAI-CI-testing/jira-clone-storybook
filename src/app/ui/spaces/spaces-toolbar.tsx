import { useState } from "react";
import cx from "classix";
import { FaAccessibleIcon, FaCar, FaVideo } from "react-icons/fa";
import { FiChevronDown, FiChevronUp, FiMinus, FiPlus, FiWifi } from "react-icons/fi";
import {
  AmenityId,
  SpaceSort,
  amenityDict,
  amenities,
  isValidSpaceSort,
  spaceSortDict,
  spaceSorts,
} from "@domain/space/space";
import { SpaceSelect } from "./space-select";
import {
  MAX_SPACE_CAPACITY,
  MIN_SPACE_CAPACITY,
  SpaceFilters,
  toggleAmenity,
} from "./spaces.filters";

const COLLAPSED_AMENITY_COUNT = 2;

/** The amenity a chip stands for, as the icon the repo's icon set offers. */
const amenityIcons: Record<AmenityId, JSX.Element> = {
  WIFI: <FiWifi size={14} aria-hidden="true" />,
  PROJECTOR: <FaVideo size={14} aria-hidden="true" />,
  ACCESSIBILITY: <FaAccessibleIcon size={14} aria-hidden="true" />,
  FREE_PARKING: <FaCar size={14} aria-hidden="true" />,
};

export const SpacesToolbar = ({
  filters,
  onChange,
  onClear,
}: SpacesToolbarProps): JSX.Element => {
  const [areAmenitiesExpanded, setAreAmenitiesExpanded] = useState(false);

  const visibleAmenities = areAmenitiesExpanded
    ? amenities
    : filters.amenities.slice(0, COLLAPSED_AMENITY_COUNT);
  const hiddenAmenityCount = filters.amenities.length - visibleAmenities.length;

  const changeCapacity = (delta: number): void =>
    onChange({
      ...filters,
      capacity: Math.min(
        MAX_SPACE_CAPACITY,
        Math.max(MIN_SPACE_CAPACITY, filters.capacity + delta)
      ),
    });

  return (
    <div className="mt-6 flex items-end justify-between gap-4">
      <div className="flex flex-col gap-1 rounded border border-border bg-elevation-surface px-3 py-2">
        <span className="font-primary-light text-2xs text-font-subtle">Amenities</span>
        <div className="flex items-center gap-2">
          {visibleAmenities.map((amenity) => (
            <AmenityChip
              key={amenity}
              amenity={amenity}
              isSelected={filters.amenities.includes(amenity)}
              onToggle={() =>
                onChange({ ...filters, amenities: toggleAmenity(filters.amenities, amenity) })
              }
            />
          ))}
          {hiddenAmenityCount > 0 && (
            <button
              type="button"
              onClick={() => setAreAmenitiesExpanded(true)}
              aria-label={`Show the ${hiddenAmenityCount} other selected amenities`}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-background-neutral-bold font-primary-bold text-2xs text-font-inverse"
            >
              +{hiddenAmenityCount}
            </button>
          )}
          <button
            type="button"
            aria-expanded={areAmenitiesExpanded}
            aria-label={areAmenitiesExpanded ? "Show fewer amenities" : "Show every amenity"}
            onClick={() => setAreAmenitiesExpanded((current) => !current)}
            className="flex h-6 w-6 items-center justify-center rounded-full bg-background-neutral text-icon hover:bg-background-neutral-hovered"
          >
            {areAmenitiesExpanded ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
          </button>
        </div>
      </div>

      <div className="flex items-end gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-primary-light text-2xs text-font-subtle">Capacity</span>
          <div className="flex items-center justify-between gap-4 rounded border border-border-bold px-4 py-3">
            <button
              type="button"
              aria-label="Decrease the minimum capacity"
              disabled={filters.capacity <= MIN_SPACE_CAPACITY}
              onClick={() => changeCapacity(-1)}
              className="text-icon hover:text-icon-brand disabled:cursor-not-allowed disabled:text-font-disabled"
            >
              <FiMinus size={16} />
            </button>
            <span className="min-w-[3ch] text-center font-primary-bold text-base text-font">
              {filters.capacity}
            </span>
            <button
              type="button"
              aria-label="Increase the minimum capacity"
              disabled={filters.capacity >= MAX_SPACE_CAPACITY}
              onClick={() => changeCapacity(1)}
              className="text-icon hover:text-icon-brand disabled:cursor-not-allowed disabled:text-font-disabled"
            >
              <FiPlus size={16} />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <span className="font-primary-light text-2xs text-font-subtle">Sort by</span>
          <SpaceSelect
            label="Sort by"
            variant="boxed"
            value={filters.sort}
            options={spaceSorts.map((sort: SpaceSort) => ({
              value: sort,
              label: spaceSortDict[sort],
            }))}
            onChange={(value) =>
              onChange({ ...filters, sort: isValidSpaceSort(value) ? value : filters.sort })
            }
          />
        </div>

        <button
          type="button"
          onClick={onClear}
          className="rounded px-2 py-3 font-primary-bold text-sm text-font hover:bg-background-neutral-hovered"
        >
          Clear all
        </button>
      </div>
    </div>
  );
};

const AmenityChip = ({
  amenity,
  isSelected,
  onToggle,
}: AmenityChipProps): JSX.Element => (
  <button
    type="button"
    aria-pressed={isSelected}
    onClick={onToggle}
    className={cx(
      "flex items-center gap-1.5 rounded py-1 pl-2 pr-1 font-primary text-xs duration-150",
      isSelected
        ? "bg-background-neutral-bold text-font-inverse"
        : "bg-background-neutral text-font hover:bg-background-neutral-hovered"
    )}
  >
    {amenityIcons[amenity]}
    {amenityDict[amenity]}
    {isSelected ? <FiMinus size={14} aria-hidden="true" /> : <FiPlus size={14} aria-hidden="true" />}
  </button>
);

interface AmenityChipProps {
  amenity: AmenityId;
  isSelected: boolean;
  onToggle: () => void;
}

interface SpacesToolbarProps {
  filters: SpaceFilters;
  onChange: (filters: SpaceFilters) => void;
  /** Puts every filter the toolbar owns back at its default. */
  onClear: () => void;
}
