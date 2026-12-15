export type SpaceListingId = string;

/** The search screen's top-level split: commercial or residential spaces. */
export const spaceCategories = ["COMMERCIAL", "RESIDENTIAL"] as const;
export type SpaceCategory = (typeof spaceCategories)[number];
export const DEFAULT_SPACE_CATEGORY: SpaceCategory = "COMMERCIAL";
export const spaceCategoryDict: Record<SpaceCategory, string> = {
  COMMERCIAL: "Commercial",
  RESIDENTIAL: "Residential",
};
export const isValidSpaceCategory = (value: string): value is SpaceCategory =>
  spaceCategories.includes(value as SpaceCategory);

/** What a listing offers; shown as the badge over its photo. */
export const spaceKinds = ["OFFICE", "DESK", "MEETING_ROOM"] as const;
export type SpaceKind = (typeof spaceKinds)[number];
export const spaceKindDict: Record<SpaceKind, string> = {
  OFFICE: "Office",
  DESK: "Desk",
  MEETING_ROOM: "Meeting Room",
};

/** How a listing is billed; the search bar's Hourly / Monthly toggle. */
export const billingPeriods = ["HOURLY", "MONTHLY"] as const;
export type BillingPeriod = (typeof billingPeriods)[number];
export const DEFAULT_BILLING_PERIOD: BillingPeriod = "HOURLY";
export const billingPeriodDict: Record<BillingPeriod, string> = {
  HOURLY: "Hourly",
  MONTHLY: "Monthly",
};
export const billingPeriodSuffixDict: Record<BillingPeriod, string> = {
  HOURLY: "/h",
  MONTHLY: "/mo",
};
export const isValidBillingPeriod = (value: string): value is BillingPeriod =>
  billingPeriods.includes(value as BillingPeriod);

/** Extras a space can offer; the filter row's amenity chips. */
export const amenities = ["WIFI", "PROJECTOR", "ACCESSIBILITY", "FREE_PARKING"] as const;
export type AmenityId = (typeof amenities)[number];
export const amenityDict: Record<AmenityId, string> = {
  WIFI: "WiFi",
  PROJECTOR: "Projector",
  ACCESSIBILITY: "Accessibility",
  FREE_PARKING: "Free Parking",
};
export const isValidAmenity = (value: string): value is AmenityId =>
  amenities.includes(value as AmenityId);

/** The building a listing sits in; the search bar's "Property Type" field. */
export const propertyTypes = [
  "OFFICE_BUILDING",
  "COWORKING_SPACE",
  "RETAIL_UNIT",
  "WAREHOUSE",
] as const;
export type PropertyType = (typeof propertyTypes)[number];
export const isValidPropertyType = (value: string): value is PropertyType =>
  propertyTypes.includes(value as PropertyType);
export const propertyTypeDict: Record<PropertyType, string> = {
  OFFICE_BUILDING: "Office Building",
  COWORKING_SPACE: "Coworking Space",
  RETAIL_UNIT: "Retail Unit",
  WAREHOUSE: "Warehouse",
};

/** The kind of room a listing rents out; the search bar's "Space Type" field. */
export const spaceTypeOptions = [
  "MEETING_ROOM",
  "EVENT_SPACE",
  "PRIVATE_OFFICE",
  "HOT_DESK",
] as const;
export type SpaceTypeOption = (typeof spaceTypeOptions)[number];
export const isValidSpaceTypeOption = (value: string): value is SpaceTypeOption =>
  spaceTypeOptions.includes(value as SpaceTypeOption);
export const spaceTypeDict: Record<SpaceTypeOption, string> = {
  MEETING_ROOM: "Meeting Room",
  EVENT_SPACE: "Event Space",
  PRIVATE_OFFICE: "Private Office",
  HOT_DESK: "Hot Desk",
};

/** Cities the search can be scoped to. */
export const spaceLocations = ["New York", "Brooklyn", "Jersey City", "Princeton"] as const;
export type SpaceLocation = (typeof spaceLocations)[number];
export const DEFAULT_SPACE_LOCATION: SpaceLocation = "New York";
export const isValidSpaceLocation = (value: string): value is SpaceLocation =>
  spaceLocations.includes(value as SpaceLocation);

/** How the results are ordered; the toolbar's "Sort by" control. */
export const spaceSorts = ["NEWEST", "PRICE_LOW", "PRICE_HIGH", "CAPACITY_HIGH"] as const;
export type SpaceSort = (typeof spaceSorts)[number];
export const DEFAULT_SPACE_SORT: SpaceSort = "NEWEST";
export const spaceSortDict: Record<SpaceSort, string> = {
  NEWEST: "New Listings",
  PRICE_LOW: "Price: low to high",
  PRICE_HIGH: "Price: high to low",
  CAPACITY_HIGH: "Capacity: high to low",
};
export const isValidSpaceSort = (value: string): value is SpaceSort =>
  spaceSorts.includes(value as SpaceSort);

/** Where a listing's pin sits on the map, as a percentage of the panel. */
export interface SpaceMapPosition {
  left: number;
  top: number;
}

export interface SpaceListing {
  id: SpaceListingId;
  category: SpaceCategory;
  kind: SpaceKind;
  /** The space's own name — "Workville". */
  name: string;
  /** The building or operator under it — "Coworking Downtown". */
  subtitle: string;
  address: string;
  location: SpaceLocation;
  propertyType: PropertyType;
  spaceType: SpaceTypeOption;
  capacity: number;
  amenities: AmenityId[];
  pricePerHour: number;
  pricePerMonth: number;
  image: string;
  mapPosition: SpaceMapPosition;
}

/** The listing's price for the billing period the search bar is set to. */
export const spaceListingPrice = (
  listing: SpaceListing,
  period: BillingPeriod
): number => (period === "HOURLY" ? listing.pricePerHour : listing.pricePerMonth);

/** A price with a thousands separator, for the price filter's labels. */
export const formatPrice = (price: number): string =>
  `$${price.toLocaleString("en-US")}`;
