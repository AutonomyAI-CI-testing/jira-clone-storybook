import { useState } from "react";
import cx from "classix";
import { FiCrosshair, FiMaximize2, FiMinimize2, FiMinus, FiPlus } from "react-icons/fi";
import {
  BillingPeriod,
  SpaceListing,
  billingPeriodSuffixDict,
  formatPrice,
  spaceListingPrice,
} from "@domain/space/space";

const MIN_ZOOM = 1;
const MAX_ZOOM = 2;
const ZOOM_STEP = 0.25;
/** Half the preview card's width, so the card can be kept inside the panel. */
const CARD_EDGE_PERCENT = 22;

export const SpacesMap = ({
  listings,
  selectedListing,
  billingPeriod,
  isExpanded,
  onSelect,
  onToggleExpanded,
}: SpacesMapProps): JSX.Element => {
  const [zoom, setZoom] = useState(MIN_ZOOM);

  /** A point's position once the zoom layer, anchored at the centre, has scaled. */
  const zoomed = (percent: number): number => 50 + (percent - 50) * zoom;

  return (
    <div className="relative h-full w-full overflow-hidden rounded-md bg-elevation-surface-sunken">
      <div
        className="absolute inset-0 duration-200"
        style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}
      >
        <img
          src="/images/spaces/map.png"
          alt=""
          className="h-full w-full object-cover object-center"
        />
        {listings.map((listing) => {
          const isSelected = listing.id === selectedListing?.id;

          return (
            <button
              key={listing.id}
              type="button"
              aria-pressed={isSelected}
              aria-label={`${listing.name}, ${listing.subtitle}`}
              onClick={() => onSelect(listing.id)}
              className="absolute -translate-x-1/2 -translate-y-full duration-150 hover:scale-110"
              style={{
                left: `${listing.mapPosition.left}%`,
                top: `${listing.mapPosition.top}%`,
              }}
            >
              <MapPin isSelected={isSelected} />
            </button>
          );
        })}
      </div>

      {selectedListing && (
        <div
          className="absolute w-[349px] -translate-x-1/2 rounded-md bg-elevation-surface p-4 shadow-lg"
          style={{
            left: `${Math.min(
              100 - CARD_EDGE_PERCENT,
              Math.max(CARD_EDGE_PERCENT, zoomed(selectedListing.mapPosition.left))
            )}%`,
            top: `${zoomed(selectedListing.mapPosition.top)}%`,
          }}
        >
          <span
            aria-hidden="true"
            className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 rounded-sm bg-elevation-surface"
          />
          <div className="flex flex-col gap-3">
            <img
              src={selectedListing.image}
              alt={`${selectedListing.name} at ${selectedListing.subtitle}`}
              className="h-[233px] w-full rounded object-cover"
            />
            <div>
              <h3 className="font-primary-bold text-xl text-font">{selectedListing.name}</h3>
              <p className="font-primary-light text-base text-font-subtle">
                {selectedListing.subtitle}
              </p>
            </div>
            <p className="font-primary-bold text-2xl text-font">
              {formatPrice(spaceListingPrice(selectedListing, billingPeriod))}
              <span className="font-primary-light text-lg text-font-subtle">
                {billingPeriodSuffixDict[billingPeriod]}
              </span>
            </p>
            <p className="font-primary-light text-sm text-font-subtle">
              {selectedListing.address}
            </p>
            <p className="font-primary-light text-sm text-font-subtle">
              Capacity:{" "}
              <span className="font-primary-bold text-font">{selectedListing.capacity}</span>
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        aria-label={isExpanded ? "Show the results list again" : "Expand the map"}
        onClick={onToggleExpanded}
        className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded border border-border-bold bg-elevation-surface text-icon shadow-sm hover:bg-elevation-surface-raised-hovered"
      >
        {isExpanded ? <FiMinimize2 size={20} /> : <FiMaximize2 size={20} />}
      </button>

      <div className="absolute bottom-3 right-3 flex flex-col items-end gap-2">
        <button
          type="button"
          aria-label="Reset the map zoom"
          onClick={() => setZoom(MIN_ZOOM)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-border-bold bg-elevation-surface text-icon shadow-sm hover:bg-elevation-surface-raised-hovered"
        >
          <FiCrosshair size={16} />
        </button>
        <div className="flex flex-col overflow-hidden rounded border border-border-bold bg-elevation-surface shadow-sm">
          <button
            type="button"
            aria-label="Zoom in"
            disabled={zoom >= MAX_ZOOM}
            onClick={() => setZoom((current) => Math.min(MAX_ZOOM, current + ZOOM_STEP))}
            className="flex h-8 w-8 items-center justify-center text-icon hover:bg-elevation-surface-raised-hovered disabled:cursor-not-allowed disabled:text-font-disabled"
          >
            <FiPlus size={16} />
          </button>
          <button
            type="button"
            aria-label="Zoom out"
            disabled={zoom <= MIN_ZOOM}
            onClick={() => setZoom((current) => Math.max(MIN_ZOOM, current - ZOOM_STEP))}
            className="flex h-8 w-8 items-center justify-center border-t border-border text-icon hover:bg-elevation-surface-raised-hovered disabled:cursor-not-allowed disabled:text-font-disabled"
          >
            <FiMinus size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

const MapPin = ({ isSelected }: MapPinProps): JSX.Element => (
  <svg viewBox="0 0 28 32" className="h-8 w-7" aria-hidden="true">
    <path
      d="M14 30.6C14 30.6 25.6 18.3 25.6 11A11.6 11.6 0 1 0 2.4 11c0 7.3 11.6 19.6 11.6 19.6Z"
      strokeWidth={2}
      className={cx("stroke-font", isSelected ? "fill-font" : "fill-elevation-surface")}
    />
    <circle
      cx="14"
      cy="11"
      r="3.5"
      strokeWidth={2}
      className={cx("fill-none", isSelected ? "stroke-font-inverse" : "stroke-font")}
    />
  </svg>
);

interface MapPinProps {
  isSelected: boolean;
}

interface SpacesMapProps {
  /** The listings the current filters keep, which are the pins on the map. */
  listings: SpaceListing[];
  selectedListing: SpaceListing | null;
  billingPeriod: BillingPeriod;
  isExpanded: boolean;
  onSelect: (listingId: string) => void;
  onToggleExpanded: () => void;
}
