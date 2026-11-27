"use client";

import { useRef } from "react";

import { Icon } from "@/components/icon.component";

const ICON_CLASSES =
  "pointer-events-none absolute right-4 top-1/2 size-[18px] -translate-y-1/2 text-muted";

export function SelectField({ placeholder, options, className, ...props }) {
  return (
    <div className="relative">
      <select
        {...props}
        className={`${className} appearance-none pr-11 ${props.value ? "" : "!text-muted"}`}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option} className="text-ink">
            {option}
          </option>
        ))}
      </select>
      <Icon name="chevron-down" className={ICON_CLASSES} />
    </div>
  );
}

/** Input tanggal native dengan placeholder sesuai desain. */
export function DateField({ placeholder, className, ...props }) {
  const inputRef = useRef(null);
  const isEmpty = !props.value;

  const handleOpenPicker = () => {
    inputRef.current.focus();
    inputRef.current.showPicker?.();
  };

  return (
    <div className="relative">
      <input
        {...props}
        ref={inputRef}
        type="date"
        className={`peer ${className} appearance-none pr-11 [&::-webkit-calendar-picker-indicator]:hidden ${isEmpty ? "not-focus:text-transparent" : ""}`}
      />
      {isEmpty && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[15px] top-1/2 -translate-y-1/2 text-sm text-muted peer-focus:hidden"
        >
          {placeholder}
        </span>
      )}
      <button
        type="button"
        onClick={handleOpenPicker}
        aria-label={placeholder}
        className="absolute right-1.5 top-1.5 flex size-9 items-center justify-center rounded-md text-muted hover:text-brand"
      >
        <Icon name="calendar" className="size-[18px]" />
      </button>
    </div>
  );
}
