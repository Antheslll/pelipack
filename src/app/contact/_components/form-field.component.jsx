export const CONTROL_CLASSES =
  "h-12 w-full rounded-lg border bg-white text-sm text-ink outline-none placeholder:text-muted focus:border-brand focus:ring-3 focus:ring-brand/20";

export const getBorderClass = (hasError) => (hasError ? "border-red-600" : "border-border");

export const getErrorId = (name) => `${name}-error`;

export function FieldLabel({ htmlFor, id, as: Tag = "label", isRequired, hint, children }) {
  return (
    <Tag
      id={id}
      htmlFor={htmlFor}
      className="block text-sm font-bold leading-[18px] text-ink"
    >
      {children}
      {isRequired && (
        <span aria-hidden="true" className="text-brand">
          {" "}
          *
        </span>
      )}
      {hint && <span className="ml-1.5 font-normal text-muted">{hint}</span>}
    </Tag>
  );
}

export function FieldError({ name, message }) {
  if (!message) return null;

  return (
    <p id={getErrorId(name)} className="mt-1.5 text-[13px] leading-5 text-red-700">
      {message}
    </p>
  );
}

/** Label + kontrol + pesan error. `children` adalah kontrolnya. */
export function FormField({ name, label, isRequired, error, className = "", children }) {
  return (
    <div className={className}>
      <FieldLabel htmlFor={name} isRequired={isRequired}>
        {label}
      </FieldLabel>
      <div className="mt-2">{children}</div>
      <FieldError name={name} message={error} />
    </div>
  );
}
