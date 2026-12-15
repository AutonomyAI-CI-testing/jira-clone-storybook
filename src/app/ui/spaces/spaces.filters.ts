import { SpaceSelectOption } from "./space-select";
import {
  AmenityId,
  BillingPeriod,
  DEFAULT_BILLING_PERIOD,
  DEFAULT_SPACE_CATEGORY,
  DEFAULT_SPACE_LOCATION,
  DEFAULT_SPACE_SORT,
  PropertyType,
  SpaceCategory,
  SpaceListing,
  SpaceLocation,
  SpaceSort,
  SpaceTypeOption,
  amenities,
  spaceListingPrice,
} from "@domain/space/space";

/** The value a filter select holds when it puts no constraint on its field. */
export const ANY = "ALL";
export type AnyValue = typeof ANY;

export interface PriceRange {
  min: number;
  max: number;
}

export interface SpaceFilters {
  category: SpaceCategory;
  billingPeriod: BillingPeriod;
  location: SpaceLocation | AnyValue;
  propertyType: PropertyType | AnyValue;
  spaceType: SpaceTypeOption | AnyValue;
  priceRange: PriceRange;
  /** A listing must offer at least one of these; an empty list means "any". */
  amenities: AmenityId[];
  capacity: number;
  sort: SpaceSort;
}

/** The capacity the search starts at, and the lowest it can be narrowed to. */
export const DEFAULT_SPACE_CAPACITY = 10;
export const MIN_SPACE_CAPACITY = 1;
export const MAX_SPACE_CAPACITY = 100;

/** The price slider's bounds per billing period, in USD. */
export const priceBounds: Record<BillingPeriod, PriceRange> = {
  HOURLY: { min: 0, max: 100 },
  MONTHLY: { min: 0, max: 2000 },
};

export const defaultSpaceFilters: SpaceFilters = {
  category: DEFAULT_SPACE_CATEGORY,
  billingPeriod: DEFAULT_BILLING_PERIOD,
  location: DEFAULT_SPACE_LOCATION,
  propertyType: ANY,
  spaceType: ANY,
  priceRange: priceBounds[DEFAULT_BILLING_PERIOD],
  amenities: [...amenities],
  capacity: DEFAULT_SPACE_CAPACITY,
  sort: DEFAULT_SPACE_SORT,
};

/** Every filter the toolbar can clear, back at its default. */
export const clearedSpaceFilters = (filters: SpaceFilters): SpaceFilters => ({
  ...defaultSpaceFilters,
  category: filters.category,
  billingPeriod: filters.billingPeriod,
  sort: filters.sort,
});

export const matchesSpaceFilters = (
  listing: SpaceListing,
  filters: SpaceFilters
): boolean => {
  if (listing.category !== filters.category) return false;
  if (filters.location !== ANY && listing.location !== filters.location) return false;
  if (filters.propertyType !== ANY && listing.propertyType !== filters.propertyType) return false;
  if (filters.spaceType !== ANY && listing.spaceType !== filters.spaceType) return false;
  if (listing.capacity < filters.capacity) return false;

  const price = spaceListingPrice(listing, filters.billingPeriod);
  if (price < filters.priceRange.min || price > filters.priceRange.max) return false;

  return (
    filters.amenities.length === 0 ||
    filters.amenities.some((amenity) => listing.amenities.includes(amenity))
  );
};

/**
 * "NEWEST" keeps the sample data's own order, which is the order the listings
 * were added in.
 */
export const sortSpaceListings = (
  listings: SpaceListing[],
  sort: SpaceSort,
  billingPeriod: BillingPeriod
): SpaceListing[] => {
  const sorted = [...listings];

  switch (sort) {
    case "PRICE_LOW":
      return sorted.sort(
        (a, b) => spaceListingPrice(a, billingPeriod) - spaceListingPrice(b, billingPeriod)
      );
    case "PRICE_HIGH":
      return sorted.sort(
        (a, b) => spaceListingPrice(b, billingPeriod) - spaceListingPrice(a, billingPeriod)
      );
    case "CAPACITY_HIGH":
      return sorted.sort((a, b) => b.capacity - a.capacity);
    case "NEWEST":
      return sorted;
  }
};

/** Toggles one amenity in the filter's list, keeping the domain order. */
export const toggleAmenity = (selected: AmenityId[], amenity: AmenityId): AmenityId[] =>
  selected.includes(amenity)
    ? selected.filter((current) => current !== amenity)
    : amenities.filter((current) => current === amenity || selected.includes(current));

/** The search bar's own fields, which the Search button applies to the filters. */
export type SpaceSearchFields = Pick<
  SpaceFilters,
  "location" | "propertyType" | "spaceType" | "billingPeriod" | "priceRange"
>;

export const defaultSpaceSearchFields: SpaceSearchFields = {
  location: defaultSpaceFilters.location,
  propertyType: defaultSpaceFilters.propertyType,
  spaceType: defaultSpaceFilters.spaceType,
  billingPeriod: defaultSpaceFilters.billingPeriod,
  priceRange: defaultSpaceFilters.priceRange,
};

/** A field's options, led by the "any" choice a select needs to stay clearable. */
export const spaceSearchOptions = <T extends string>(
  values: readonly T[],
  anyLabel: string,
  labels?: Record<T, string>
): SpaceSelectOption[] => [
  { value: ANY, label: anyLabel },
  ...values.map((value) => ({ value, label: labels?.[value] ?? value })),
];

/**
 * A select hands back a plain string; only one of the field's own options (or
 * the "any" choice) is kept, so an unexpected value never reaches the filters.
 */
export const asFilterValue = <T extends string>(
  value: string,
  isValid: (candidate: string) => candidate is T
): T | AnyValue => (value === ANY || isValid(value) ? value : ANY);
