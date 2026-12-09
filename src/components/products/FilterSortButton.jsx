"use client";

import { useDispatch } from "react-redux";
import { openFilter } from "@/redux/slices/productFilterSlice";

export default function FilterSortButton() {
  const dispatch = useDispatch();

  return (
    <button
      type="button"
      onClick={() => dispatch(openFilter())}
      className="hover-lift flex items-center gap-2 rounded-lg border border-[#958487] bg-[#F4F4F4] px-3 py-1 text-sm leading-[26px] tracking-[-0.28px] md:text-base md:tracking-[-0.32px] whitespace-nowrap text-[#595959]"
    >
      Filter &amp; Sort
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-4 md:size-5">
        <path
          d="M2.5 5.833H5M2.5 14.167H7.5M15 14.167h2.5M12.5 5.833h5M7.5 8.333a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5ZM12.5 16.667a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
