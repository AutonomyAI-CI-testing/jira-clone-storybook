import cx from "classix";
import { FiSearch } from "react-icons/fi";
import { Button } from "@app/components/button/button";
import {
  BillingPeriod,
  PropertyType,
  SpaceCategory,
  SpaceLocation,
  SpaceTypeOption,
  billingPeriodDict,
  billingPeriods,
  isValidPropertyType,
  isValidSpaceLocation,
  isValidSpaceTypeOption,
  propertyTypeDict,
  propertyTypes,
  spaceCategories,
  spaceCategoryDict,
  spaceLocations,
  spaceTypeDict,
  spaceTypeOptions,
} from "@domain/space/space";
import { PriceRange } from "./price-range";
import { SpaceSelect } from "./space-select";
import {
  SpaceSearchFields,
  asFilterValue,
  priceBounds,
  spaceSearchOptions,
} from "./spaces.filters";

export const SpacesSearch = ({
  category,
  searchFields,
  onCategoryChange,
  onSearchFieldsChange,
  onSearch,
}: SpacesSearchProps): JSX.Element => {
  const changeBillingPeriod = (billingPeriod: BillingPeriod): void =>
    onSearchFieldsChange({
      ...searchFields,
      billingPeriod,
      priceRange: priceBounds[billingPeriod],
    });

  return (
    <div className="mx-auto w-full max-w-[1470px] px-4">
      <div className="flex justify-center gap-8">
        {spaceCategories.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === category}
            onClick={() => onCategoryChange(option)}
            className={cx(
              "border-b-2 pb-2 font-primary text-sm duration-150",
              option === category
                ? "border-b-font text-font"
                : "border-b-transparent text-font-subtle hover:text-font"
            )}
          >
            {spaceCategoryDict[option]}
          </button>
        ))}
      </div>

      <form
        className="mt-9 flex items-center gap-2 rounded-md border border-border bg-elevation-surface py-4 pl-8 pr-6 shadow-md"
        onSubmit={(event) => {
          event.preventDefault();
          onSearch();
        }}
      >
        <SearchField label="Location" width="w-[150px]">
          <SpaceSelect
            label="Location"
            value={searchFields.location}
            options={spaceSearchOptions<SpaceLocation>(spaceLocations, "All locations")}
            onChange={(value) =>
              onSearchFieldsChange({
                ...searchFields,
                location: asFilterValue(value, isValidSpaceLocation),
              })
            }
          />
        </SearchField>

        <SearchField label="Property Type" width="w-[180px]">
          <SpaceSelect
            label="Property type"
            value={searchFields.propertyType}
            options={spaceSearchOptions<PropertyType>(propertyTypes, "All types", propertyTypeDict)}
            onChange={(value) =>
              onSearchFieldsChange({
                ...searchFields,
                propertyType: asFilterValue(value, isValidPropertyType),
              })
            }
          />
        </SearchField>

        <div className="px-4">
          <div className="flex items-center rounded bg-elevation-surface-sunken p-2">
            {billingPeriods.map((period) => (
              <button
                key={period}
                type="button"
                aria-pressed={period === searchFields.billingPeriod}
                onClick={() => changeBillingPeriod(period)}
                className={cx(
                  "rounded px-4 py-2 font-primary text-sm duration-150",
                  period === searchFields.billingPeriod
                    ? "bg-background-neutral-bold text-font-inverse"
                    : "text-font-subtle hover:text-font"
                )}
              >
                {billingPeriodDict[period]}
              </button>
            ))}
          </div>
        </div>

        <SearchField label="Space Type" width="w-[260px]">
          <SpaceSelect
            label="Space type"
            value={searchFields.spaceType}
            options={spaceSearchOptions<SpaceTypeOption>(
              spaceTypeOptions,
              "All spaces",
              spaceTypeDict
            )}
            onChange={(value) =>
              onSearchFieldsChange({
                ...searchFields,
                spaceType: asFilterValue(value, isValidSpaceTypeOption),
              })
            }
          />
        </SearchField>

        <SearchField label="Price" width="w-[300px]">
          <PriceRange
            label="Price"
            bounds={priceBounds[searchFields.billingPeriod]}
            value={searchFields.priceRange}
            onChange={(priceRange) => onSearchFieldsChange({ ...searchFields, priceRange })}
          />
        </SearchField>

        <Button
          type="submit"
          color="neutral"
          variant="contained"
          className="ml-auto h-12 shrink-0 px-7"
        >
          <FiSearch size={16} aria-hidden="true" />
          Search
        </Button>
      </form>
    </div>
  );
};

const SearchField = ({ label, width, children }: SearchFieldProps): JSX.Element => (
  <div className={cx("flex flex-col gap-1 border-l border-border px-4", width)}>
    <span className="font-primary-light text-2xs text-font-subtle">{label}</span>
    {children}
  </div>
);

interface SearchFieldProps {
  label: string;
  width: string;
  children: JSX.Element;
}

interface SpacesSearchProps {
  category: SpaceCategory;
  /** The search bar's own, not-yet-submitted values. */
  searchFields: SpaceSearchFields;
  onCategoryChange: (category: SpaceCategory) => void;
  onSearchFieldsChange: (fields: SpaceSearchFields) => void;
  onSearch: () => void;
}
