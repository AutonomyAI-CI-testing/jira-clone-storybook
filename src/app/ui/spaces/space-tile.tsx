import cx from "classix";
import { FiHeart, FiMapPin, FiUsers } from "react-icons/fi";
import {
  BillingPeriod,
  SpaceListing,
  billingPeriodSuffixDict,
  formatPrice,
  spaceKindDict,
  spaceListingPrice,
} from "@domain/space/space";

export const SpaceTile = ({
  listing,
  billingPeriod,
  isSelected,
  isFavorite,
  onSelect,
  onToggleFavorite,
}: SpaceTileProps): JSX.Element => (
  <article
    className={cx(
      "relative flex gap-4 rounded-md bg-elevation-surface p-4 shadow-xs outline outline-2 outline-transparent duration-150",
      isSelected ? "outline-border-brand" : "hover:outline-border-brand",
      "focus-within:outline-border-brand"
    )}
  >
    <div className="relative h-[206px] w-[280px] shrink-0 overflow-hidden rounded">
      <img
        src={listing.image}
        alt={`${listing.name} at ${listing.subtitle}`}
        className="h-full w-full object-cover"
      />
      <span className="absolute left-3 top-3 rounded bg-font px-3 py-1 font-primary text-2xs text-font-inverse">
        {spaceKindDict[listing.kind]}
      </span>
      <button
        type="button"
        aria-label={
          isFavorite
            ? `Remove ${listing.name} from saved spaces`
            : `Save ${listing.name} to saved spaces`
        }
        aria-pressed={isFavorite}
        onClick={() => onToggleFavorite(listing.id)}
        className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-elevation-surface text-icon shadow-xs hover:text-icon-danger"
      >
        <FiHeart size={16} className={cx(isFavorite && "fill-icon-danger text-icon-danger")} />
      </button>
    </div>
    <div className="flex min-w-0 flex-1 flex-col">
      <h3 className="font-primary-black text-xl text-font">
        <button
          type="button"
          onClick={() => onSelect(listing.id)}
          className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          {listing.name}
        </button>
      </h3>
      <p className="font-primary-light text-base text-font-subtle">{listing.subtitle}</p>
      <p className="mt-6 font-primary-bold text-2xl text-font">
        {formatPrice(spaceListingPrice(listing, billingPeriod))}
        <span className="font-primary-light text-lg text-font-subtle">
          {billingPeriodSuffixDict[billingPeriod]}
        </span>
      </p>
      <div className="mt-auto flex flex-col gap-2 pt-6">
        <p className="flex items-center gap-2 font-primary-light text-sm text-font-subtle">
          <FiMapPin className="shrink-0 text-icon-subtle" aria-hidden="true" />
          {listing.address}
        </p>
        <p className="flex items-center gap-2 font-primary-light text-sm text-font-subtle">
          <FiUsers className="shrink-0 text-icon-subtle" aria-hidden="true" />
          Capacity: <span className="font-primary-bold text-font">{listing.capacity}</span>
        </p>
      </div>
    </div>
  </article>
);

interface SpaceTileProps {
  listing: SpaceListing;
  billingPeriod: BillingPeriod;
  isSelected: boolean;
  isFavorite: boolean;
  onSelect: (listingId: string) => void;
  onToggleFavorite: (listingId: string) => void;
}
