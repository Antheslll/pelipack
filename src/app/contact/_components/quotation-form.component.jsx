"use client";

import { Eyebrow } from "@/components/eyebrow.component";
import { Icon } from "@/components/icon.component";
import {
  finishingOptions,
  materialOptions,
  packagingTypeOptions,
} from "@/data/quotation-options.data";

import { quotationFormContent as content } from "../_data/contact-page.data";
import { getTodayValue, useQuotationForm } from "../_hooks/use-quotation-form.hook";
import { FileDropzone } from "./file-dropzone.component";
import {
  CONTROL_CLASSES,
  FieldError,
  FieldLabel,
  FormField,
  getBorderClass,
  getErrorId,
} from "./form-field.component";
import { FormSuccess } from "./form-success.component";
import { DateField, SelectField } from "./picker-fields.component";

function FormGroup({ group, children, className = "mt-[39px]" }) {
  return (
    <fieldset className={className}>
      <legend className="flex w-full items-center gap-3">
        <span className="flex h-[26px] w-[30px] items-center justify-center rounded-md bg-brand-tint text-xs font-bold text-brand">
          {group.number}
        </span>
        <span className="text-lg font-bold leading-[26px]">{group.title}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </legend>
      <div className="mt-3 grid gap-x-5 gap-y-[18px] sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export function QuotationForm() {
  const {
    values,
    errors,
    status,
    statusMessage,
    honeypot,
    setHoneypot,
    handleChange,
    handleSubmit,
  } = useQuotationForm({
    invalidMessage: content.invalidMessage,
    errorMessages: content.errorMessages,
  });
  const { fields, groups } = content;
  const isSubmitting = status === "submitting";

  // Atribut yang sama untuk semua kontrol teks.
  const getControlProps = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: (event) => handleChange(name, event.target.value),
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? getErrorId(name) : undefined,
    className: `${CONTROL_CLASSES} ${getBorderClass(errors[name])} px-[15px]`,
  });

  const renderTextField = (name, { isRequired = false, type = "text", ...props } = {}) => (
    <FormField
      name={name}
      label={fields[name].label}
      isRequired={isRequired}
      error={errors[name]}
      className={props.fieldClassName}
    >
      <input
        {...getControlProps(name)}
        type={type}
        placeholder={fields[name].placeholder}
        autoComplete={props.autoComplete}
        aria-required={isRequired}
      />
    </FormField>
  );

  return (
    <>
      <div className="rounded-[20px] border border-line px-5 pb-8 pt-8 sm:px-[43px] sm:pb-[43px] sm:pt-[43px]">
        <Eyebrow>{content.eyebrow}</Eyebrow>
        <h2 className="mt-[17px] text-[28px] font-bold leading-tight sm:text-[34px] sm:leading-[42px]">
          {content.title}
        </h2>
        <p className="mt-[11px] text-base leading-[26px] text-copy">{content.description}</p>
        <p className="mt-[11px] text-[13px] font-bold leading-5 text-muted">
          <span aria-hidden="true" className="mr-1.5 text-brand">
            *
          </span>
          {content.requiredNote}
        </p>

        <form noValidate onSubmit={handleSubmit}>
          {/* Honeypot anti-bot: tidak terlihat dan tidak bisa difokus oleh pengunjung. */}
          <div aria-hidden="true" className="absolute -left-[10000px] size-px overflow-hidden">
            <label>
              {content.honeypotLabel}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />
            </label>
          </div>

          <FormGroup group={groups.contact} className="mt-[31px]">
            {renderTextField("fullName", { isRequired: true, autoComplete: "name" })}
            {renderTextField("companyName", { isRequired: true, autoComplete: "organization" })}
            {renderTextField("email", { isRequired: true, type: "email", autoComplete: "email" })}
            <FormField
              name="whatsapp"
              label={fields.whatsapp.label}
              isRequired
              error={errors.whatsapp}
            >
              <div
                className={`flex h-12 items-center rounded-lg border focus-within:border-brand focus-within:ring-3 focus-within:ring-brand/20 ${getBorderClass(errors.whatsapp)}`}
              >
                <span className="border-r border-line px-[15px] text-sm font-bold leading-6">
                  {fields.whatsapp.prefix}
                </span>
                <input
                  {...getControlProps("whatsapp")}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  placeholder={fields.whatsapp.placeholder}
                  aria-required="true"
                  className="h-full min-w-0 flex-1 rounded-r-lg bg-transparent px-[15px] text-sm outline-none placeholder:text-muted"
                />
              </div>
            </FormField>
          </FormGroup>

          <FormGroup group={groups.product}>
            <div className="sm:col-span-2">
              <FieldLabel as="p" id="packagingType-label" isRequired>
                {fields.packagingType.label}
              </FieldLabel>
              <div
                role="radiogroup"
                aria-labelledby="packagingType-label"
                aria-required="true"
                className="mt-2 grid grid-cols-2 gap-2.5 xl:grid-cols-[150fr_150fr_150fr_150fr]"
              >
                {packagingTypeOptions.map((option) => {
                  const isChecked = values.packagingType === option.value;

                  return (
                    <label
                      key={option.value}
                      className={`flex min-h-[52px] cursor-pointer items-center gap-2 rounded-lg border py-2 pl-[9px] pr-1 text-[13px] font-bold xl:gap-1.5 xl:whitespace-nowrap xl:pr-0 xl:text-[12.5px] ${isChecked ? "border-brand bg-brand-tint ring-1 ring-brand" : "border-border"}`}
                    >
                      <input
                        type="radio"
                        name="packagingType"
                        value={option.value}
                        checked={isChecked}
                        onChange={() => handleChange("packagingType", option.value)}
                        className="size-4 shrink-0 accent-[#1c84c4]"
                      />
                      {option.label}
                    </label>
                  );
                })}
              </div>
              <FieldError name="packagingType" message={errors.packagingType} />
            </div>

            {renderTextField("productName")}
            <div>
              <FieldLabel as="p" id="dimensions-label">
                {fields.dimensions.label}
              </FieldLabel>
              <div role="group" aria-labelledby="dimensions-label" className="mt-2 grid grid-cols-3 gap-2.5">
                {fields.dimensions.items.map((item) => (
                  <div key={item.name} className="relative">
                    <input
                      {...getControlProps(item.name)}
                      inputMode="decimal"
                      placeholder={item.placeholder}
                      aria-label={item.label}
                      className={`${CONTROL_CLASSES} ${getBorderClass(errors[item.name])} pl-[13px] pr-9`}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[13px] font-bold text-muted"
                    >
                      {fields.dimensions.unit}
                    </span>
                  </div>
                ))}
              </div>
              {fields.dimensions.items.map((item) => (
                <FieldError key={item.name} name={item.name} message={errors[item.name]} />
              ))}
            </div>

            <FormField name="material" label={fields.material.label} error={errors.material}>
              <SelectField
                {...getControlProps("material")}
                placeholder={fields.material.placeholder}
                options={materialOptions}
              />
            </FormField>
            <FormField name="finishing" label={fields.finishing.label} error={errors.finishing}>
              <SelectField
                {...getControlProps("finishing")}
                placeholder={fields.finishing.placeholder}
                options={finishingOptions}
              />
            </FormField>
          </FormGroup>

          <FormGroup group={groups.production}>
            <FormField
              name="quantity"
              label={fields.quantity.label}
              isRequired
              error={errors.quantity}
            >
              <div className="relative">
                <input
                  {...getControlProps("quantity")}
                  inputMode="numeric"
                  placeholder={fields.quantity.placeholder}
                  aria-required="true"
                  className={`${CONTROL_CLASSES} ${getBorderClass(errors.quantity)} pl-[15px] pr-12`}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[13px] font-bold text-muted"
                >
                  {fields.quantity.unit}
                </span>
              </div>
            </FormField>
            <FormField name="targetDate" label={fields.targetDate.label} error={errors.targetDate}>
              <DateField
                {...getControlProps("targetDate")}
                placeholder={fields.targetDate.placeholder}
                min={getTodayValue()}
              />
            </FormField>
            {renderTextField("location", { fieldClassName: "sm:col-span-2" })}
          </FormGroup>

          <FormGroup group={groups.detail}>
            <FormField
              name="message"
              label={fields.message.label}
              error={errors.message}
              className="sm:col-span-2"
            >
              <textarea
                {...getControlProps("message")}
                rows={5}
                placeholder={fields.message.placeholder}
                className={`${CONTROL_CLASSES} ${getBorderClass(errors.message)} !h-[120px] resize-y px-[15px] py-3.5`}
              />
            </FormField>
            {["artwork", "reference"].map((name) => (
              <div key={name} className="-mt-1.5">
                <FileDropzone
                  name={name}
                  label={fields[name].label}
                  content={content}
                  file={values[name]}
                  error={errors[name]}
                  onChange={handleChange}
                />
              </div>
            ))}
          </FormGroup>

          <label className="mt-[31px] flex cursor-pointer items-start gap-3 text-sm leading-[22px] text-copy">
            <input
              type="checkbox"
              name="consent"
              checked={values.consent}
              onChange={(event) => handleChange("consent", event.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? getErrorId("consent") : undefined}
              className="mt-px size-5 shrink-0 accent-[#1c84c4]"
            />
            {content.consent}
          </label>
          <FieldError name="consent" message={errors.consent} />

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-[29px] flex min-h-14 w-full items-center justify-center gap-3 rounded-lg bg-brand px-4 text-base font-bold text-white transition-colors hover:bg-brand-strong disabled:opacity-60"
          >
            {isSubmitting ? content.submittingLabel : content.submitLabel}
            <Icon name="arrow-right" className="size-[18px]" />
          </button>
          <p role="alert" className="mt-3 text-center text-sm font-bold text-red-700 empty:mt-0">
            {status === "error" ? statusMessage : ""}
          </p>
        </form>
      </div>

      <div aria-live="polite">
        {status === "success" && <FormSuccess content={content.success} />}
      </div>
    </>
  );
}
