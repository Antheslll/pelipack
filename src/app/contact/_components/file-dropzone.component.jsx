"use client";

import { useRef, useState } from "react";

import { Icon } from "@/components/icon.component";
import { IMAGE_TYPES } from "@/schemas/quotation.schema";

import { FieldError, FieldLabel, getErrorId } from "./form-field.component";

const ACCEPT = Object.entries(IMAGE_TYPES)
  .flatMap(([type, extensions]) => [type, ...extensions.map((extension) => `.${extension}`)])
  .join(",");

export function FileDropzone({ name, label, content, file, error, onChange }) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);

    const [droppedFile] = event.dataTransfer.files;
    if (droppedFile) onChange(name, droppedFile);
  };

  const handleRemove = () => {
    inputRef.current.value = "";
    onChange(name, null);
  };

  return (
    <div>
      <FieldLabel htmlFor={name} hint={content.optionalLabel}>
        {label}
      </FieldLabel>
      <label
        htmlFor={name}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`mt-1 flex min-h-[108px] cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed px-3 py-3 text-center has-focus-visible:ring-3 has-focus-visible:ring-brand/30 ${isDragging ? "border-brand bg-brand-tint" : error ? "border-red-600 bg-[#fafbfc]" : "border-[#c3cbd2] bg-[#fafbfc] hover:border-brand"}`}
      >
        <span className="flex size-9 items-center justify-center rounded-full bg-brand-tint text-brand">
          <Icon name="upload" className="size-[18px]" />
        </span>
        <span className="mt-2.5 max-w-full break-all text-[13px] font-bold text-copy">
          {file ? file.name : content.dropzoneLabel}
        </span>
        <span className="mt-1 text-xs text-muted">{content.fileHint}</span>
        <input
          ref={inputRef}
          id={name}
          name={name}
          type="file"
          accept={ACCEPT}
          onChange={(event) => onChange(name, event.target.files[0] ?? null)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? getErrorId(name) : undefined}
          className="sr-only"
        />
      </label>
      {file && (
        <button
          type="button"
          onClick={handleRemove}
          className="mt-1.5 text-[13px] font-bold text-brand"
        >
          {content.removeFileLabel}
        </button>
      )}
      <FieldError name={name} message={error} />
    </div>
  );
}
