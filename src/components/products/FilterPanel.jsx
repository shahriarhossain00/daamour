"use client";

import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  clearAll,
  closeFilter,
  setGender,
  setSortBy,
  toggleFamily,
} from "@/redux/slices/productFilterSlice";
import Drawer from "@/components/ui/Drawer";
import CloseIcon from "@/components/ui/CloseIcon";

const sortOptions = [
  { value: "most-relevant", label: "Most Relevant" },
  { value: "best-selling", label: "Best Selling" },
  { value: "new-arrival", label: "New Arrival" },
  { value: "price-low-high", label: "Price: Low to High" },
  { value: "price-high-low", label: "Price: High to Low" },
];

const genderOptions = [
  { value: "women", label: "For Women" },
  { value: "men", label: "For Men" },
  { value: "universal", label: "Universal" },
];

const familyOptions = [
  { value: "floral", label: "Floral" },
  { value: "woody", label: "Woody" },
  { value: "amber", label: "Amber" },
  { value: "chypre", label: "Chypre" },
  { value: "leather", label: "Leather" },
  { value: "aldehyde", label: "Aldehyde" },
  { value: "spicy", label: "Spicy" },
  { value: "gourmand", label: "Gourmand" },
  { value: "fougere", label: "Fougere" },
];

function FilterSection({ id, title, children }) {
  return (
    <div
      role="group"
      aria-labelledby={id}
      className="flex flex-col gap-4 border-b border-[#D0D5DD] px-6 py-4 last:border-b-0"
    >
      <p id={id} className="text-base leading-[22px] text-[#202020]">
        {title}
      </p>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}

function OptionRow({ type, name, label, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-base leading-[22px]">
      <input
        type={type}
        name={name}
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={`flex size-4 shrink-0 items-center justify-center border border-[#595959] peer-focus-visible:ring-2 peer-focus-visible:ring-[#958487] ${
          type === "radio" ? "rounded-full" : "rounded-[3px]"
        } ${checked && type === "checkbox" ? "border-[#202020] bg-[#202020]" : ""}`}
      >
        {checked && type === "radio" && <span className="size-2 rounded-full bg-[#202020]" />}
        {checked && type === "checkbox" && (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path
              d="m2 5 2 2 4-4"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span className={checked ? "text-[#202020]" : "text-[#595959]"}>{label}</span>
    </label>
  );
}

export default function FilterPanel() {
  const dispatch = useDispatch();
  const { isOpen, sortBy, gender, families } = useSelector((state) => state.productFilter);

  const handleClose = useCallback(() => dispatch(closeFilter()), [dispatch]);

  return (
    <Drawer isOpen={isOpen} onClose={handleClose} labelledBy="filter-panel-title">
      <header className="flex items-center justify-between border-b border-[#D0D5DD] px-6 py-4">
        <h2 id="filter-panel-title" className="text-lg leading-[22px] font-medium text-brand-800">
          Filter &amp; Sort
        </h2>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => dispatch(clearAll())}
            className="text-base leading-[26px] tracking-[-0.32px] text-[#595959] underline"
          >
            Clear All
          </button>

          <button
            type="button"
            aria-label="Close"
            onClick={handleClose}
            className="flex size-6 items-center justify-center text-[#141B34]"
          >
            <CloseIcon />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        <FilterSection id="filter-sort-by" title="Sort By">
          {sortOptions.map((option) => (
            <OptionRow
              key={option.value}
              type="radio"
              name="sort-by"
              label={option.label}
              checked={sortBy === option.value}
              onChange={() => dispatch(setSortBy(option.value))}
            />
          ))}
        </FilterSection>

        <FilterSection id="filter-gender" title="Filter By">
          {genderOptions.map((option) => (
            <OptionRow
              key={option.value}
              type="radio"
              name="gender"
              label={option.label}
              checked={gender === option.value}
              onChange={() => dispatch(setGender(option.value))}
            />
          ))}
        </FilterSection>

        <FilterSection id="filter-family" title="Fragrance Family">
          {familyOptions.map((option) => (
            <OptionRow
              key={option.value}
              type="checkbox"
              name="family"
              label={option.label}
              checked={families.includes(option.value)}
              onChange={() => dispatch(toggleFamily(option.value))}
            />
          ))}
        </FilterSection>
      </div>
    </Drawer>
  );
}
