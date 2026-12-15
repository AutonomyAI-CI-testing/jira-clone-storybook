import { useMemo, useState } from "react";
import cx from "classix";
import { FiGrid, FiMap, FiSearch } from "react-icons/fi";
import { Button } from "@app/components/button/button";
import { ScrollArea } from "@app/components/scroll-area/scroll-area";
import { SpaceListing } from "@domain/space/space";
import { SpaceTile } from "./space-tile";
import { SpacesHeader } from "./spaces-header";
import { SpacesMap } from "./spaces-map";
import { SpacesSearch } from "./spaces-search";
import { SpacesToolbar } from "./spaces-toolbar";
import {
  ANY,
  SpaceFilters,
  SpaceSearchFields,
  clearedSpaceFilters,
  defaultSpaceFilters,
  defaultSpaceSearchFields,
  matchesSpaceFilters,
  priceBounds,
  sortSpaceListings,
} from "./spaces.filters";

/** Which of the results panels the screen shows. */
type SpacesViewMode = "split" | "list" | "map";

export const SpacesView = ({ listings }: SpacesViewProps): JSX.Element => {
  const [filters, setFilters] = useState<SpaceFilters>(defaultSpaceFilters);
  const [searchFields, setSearchFields] =
    useState<SpaceSearchFields>(defaultSpaceSearchFields);
  const [view, setView] = useState<SpacesViewMode>("split");
  const [selectedListingId, setSelectedListingId] = useState<string | null>(null);
  const [favouriteIds, setFavouriteIds] = useState<string[]>([]);

  const results = useMemo(
    () =>
      sortSpaceListings(
        listings.filter((listing) => matchesSpaceFilters(listing, filters)),
        filters.sort,
        filters.billingPeriod
      ),
    [listings, filters]
  );

  // A listing the filters have just removed cannot stay the map's selection.
  const selectedListing =
    results.find((listing) => listing.id === selectedListingId) ?? results[0] ?? null;

  const changeSearchFields = (next: SpaceSearchFields): void => {
    setSearchFields(next);

    // The billing period is also what the cards price against, so it applies at once.
    if (next.billingPeriod !== filters.billingPeriod) {
      setFilters((current) => ({
        ...current,
        billingPeriod: next.billingPeriod,
        priceRange: priceBounds[next.billingPeriod],
      }));
    }
  };

  const applySearch = (): void =>
    setFilters((current) => ({
      ...current,
      location: searchFields.location,
      propertyType: searchFields.propertyType,
      spaceType: searchFields.spaceType,
      priceRange: searchFields.priceRange,
    }));

  const clearFilters = (): void => {
    setFilters(clearedSpaceFilters(filters));
    setSearchFields(defaultSpaceSearchFields);
  };

  const toggleFavourite = (listingId: string): void =>
    setFavouriteIds((current) =>
      current.includes(listingId)
        ? current.filter((id) => id !== listingId)
        : [...current, listingId]
    );

  return (
    <div className="flex min-h-full flex-col bg-elevation-surface">
      <SpacesHeader />

      <main className="flex-1 pb-16">
        <div className="mx-auto w-full max-w-[1500px] px-[15px] pt-[160px]">
          <h1 className="text-center font-primary-black text-5xl leading-none text-font">
            Let&apos;s Find Your Ideal Space
          </h1>
          <p className="mt-4 text-center font-primary-light text-xl text-font-subtle">
            Discover residential and commercial properties tailored to your needs
          </p>

          <div className="mt-[59px]">
            <SpacesSearch
              category={filters.category}
              searchFields={searchFields}
              onCategoryChange={(category) =>
                setFilters((current) => ({ ...current, category }))
              }
              onSearchFieldsChange={changeSearchFields}
              onSearch={applySearch}
            />
          </div>

          <div className="mx-auto w-full max-w-[1470px]">
            <SpacesToolbar filters={filters} onChange={setFilters} onClear={clearFilters} />

            <div className="mt-6 flex items-center justify-between">
              <div>
                <h2 className="font-primary-bold text-lg text-font">
                  {results.length} {results.length === 1 ? "Space" : "Spaces"} Available
                </h2>
                <p className="font-primary-light text-sm text-font-subtle">
                  {filters.location === ANY ? "In all locations" : `In ${filters.location}`}
                </p>
              </div>

              <div className="flex items-center gap-1 rounded bg-elevation-surface-sunken p-1">
                <ViewToggle
                  label="List only"
                  isActive={view === "list"}
                  onClick={() => setView(view === "list" ? "split" : "list")}
                >
                  <FiGrid size={18} />
                </ViewToggle>
                <ViewToggle
                  label="List and map"
                  isActive={view !== "list"}
                  onClick={() => setView("split")}
                >
                  <FiMap size={18} />
                </ViewToggle>
              </div>
            </div>
          </div>

          {results.length === 0 ? (
            <EmptyResults
              isResidential={filters.category === "RESIDENTIAL"}
              onClear={clearFilters}
            />
          ) : (
            <div
              className={cx(
                "mx-auto mt-6 flex w-full max-w-[1470px] gap-6",
                view === "map" ? "h-[900px]" : "h-[659px]"
              )}
            >
              {view !== "map" && (
                <div className="h-full w-[645px] shrink-0">
                  <ScrollArea className="pr-4">
                    <div className="flex flex-col gap-6 pb-1">
                      {results.map((listing) => (
                        <SpaceTile
                          key={listing.id}
                          listing={listing}
                          billingPeriod={filters.billingPeriod}
                          isSelected={listing.id === selectedListing?.id}
                          isFavorite={favouriteIds.includes(listing.id)}
                          onSelect={setSelectedListingId}
                          onToggleFavorite={toggleFavourite}
                        />
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              )}

              {view !== "list" && (
                <div className="min-w-0 flex-1">
                  <SpacesMap
                    listings={results}
                    selectedListing={selectedListing}
                    billingPeriod={filters.billingPeriod}
                    isExpanded={view === "map"}
                    onSelect={setSelectedListingId}
                    onToggleExpanded={() =>
                      setView((current) => (current === "map" ? "split" : "map"))
                    }
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

const ViewToggle = ({ label, isActive, onClick, children }: ViewToggleProps): JSX.Element => (
  <button
    type="button"
    aria-label={label}
    aria-pressed={isActive}
    onClick={onClick}
    className={cx(
      "flex h-7 w-7 items-center justify-center rounded duration-150",
      isActive
        ? "bg-background-neutral-bold text-font-inverse"
        : "text-icon-subtle hover:bg-background-neutral-hovered"
    )}
  >
    {children}
  </button>
);

const EmptyResults = ({ isResidential, onClear }: EmptyResultsProps): JSX.Element => (
  <div className="mx-auto mt-6 flex w-full max-w-[1470px] flex-col items-center gap-3 rounded-md border border-border bg-elevation-surface-raised px-10 py-16 text-center">
    <FiSearch size={28} className="text-icon-subtle" aria-hidden="true" />
    <p className="font-primary-bold text-base text-font">No spaces match your search</p>
    <p className="font-primary-light text-sm text-font-subtle">
      {isResidential
        ? "This sample only holds commercial spaces, so the residential tab has nothing to show yet."
        : "Try widening the price range, lowering the capacity or choosing fewer amenities."}
    </p>
    <Button color="neutral" variant="subtlest" onClick={onClear} className="mt-2">
      Clear all filters
    </Button>
  </div>
);

interface ViewToggleProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
  children: JSX.Element;
}

interface EmptyResultsProps {
  isResidential: boolean;
  onClear: () => void;
}

interface SpacesViewProps {
  listings: SpaceListing[];
}
