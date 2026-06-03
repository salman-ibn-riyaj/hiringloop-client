"use client";

import { ArrowUpFromSquare, Factory, LocationArrow } from "@gravity-ui/icons";
import {
  Button,
  FieldError,
  Fieldset,
  Form,
  Input,
  Label,
  ListBox,
  Select,
  TextArea,
  TextField,
} from "@heroui/react";
import { useRef, useState } from "react";

const INDUSTRIES = [
  { id: "technology", label: "Technology" },
  { id: "finance", label: "Finance" },
  { id: "healthcare", label: "Healthcare" },
  { id: "education", label: "Education" },
  { id: "ecommerce", label: "E-Commerce" },
  { id: "manufacturing", label: "Manufacturing" },
  { id: "media", label: "Media & Entertainment" },
  { id: "real_estate", label: "Real Estate" },
  { id: "logistics", label: "Logistics & Transport" },
  { id: "other", label: "Other" },
];

const EMPLOYEE_RANGES = [
  { id: "1-10", label: "1-10 employees" },
  { id: "11-50", label: "11-50 employees" },
  { id: "51-200", label: "51-200 employees" },
  { id: "201-500", label: "201-500 employees" },
  { id: "501-1000", label: "501-1000 employees" },
  { id: "1000+", label: "1000+ employees" },
];

export default function RegisterCompanyForm({ onCancel, onSuccess }) {
  const [logo, setLogo] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  function handleLogoChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogo(file);
    setLogoPreview(URL.createObjectURL(file));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    if (logo) formData.append("logo", logo);

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/recruiter/company/register", {
        method: "POST",
        body: formData,
      });
      if (res.ok) onSuccess?.();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="p-4">
      <Form onSubmit={handleSubmit}>
        <Fieldset>
          <Fieldset.Legend className="mb-1 flex items-center gap-2 text-base font-semibold">
            <Factory className="h-4 w-4 text-primary" />
            Register New Company
          </Fieldset.Legend>

          <Fieldset.Group className="mt-4 space-y-4">
            {/* Row 1: Company Name + Industry */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <TextField isRequired fullWidth name="companyName">
                <Label>Company Name</Label>
                <Input placeholder="e.g. Acme Corp" />
                <FieldError />
              </TextField>

              <Select
                isRequired
                fullWidth
                name="industry"
                placeholder="Technology"
              >
                <Label>Industry / Category</Label>
                <Select.Trigger>
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>
                <FieldError />
                <Select.Popover>
                  <ListBox>
                    {INDUSTRIES.map((i) => (
                      <ListBox.Item key={i.id} id={i.id} textValue={i.label}>
                        {i.label}
                      </ListBox.Item>
                    ))}
                  </ListBox>
                </Select.Popover>
              </Select>
            </div>

            {/* Row 2: Website + Location */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <TextField isRequired fullWidth name="website">
                <Label>Website URL</Label>
                <div className="flex overflow-hidden rounded-lg border border-border bg-surface">
                  <span className="flex items-center border-r border-border bg-surface-secondary px-3 text-xs text-muted select-none whitespace-nowrap">
                    https://
                  </span>
                  <Input
                    placeholder="www.company.com"
                    className="min-w-0 border-0 bg-transparent shadow-none"
                  />
                </div>
                <FieldError />
              </TextField>

              <TextField isRequired fullWidth name="location">
                <Label>Location</Label>
                <div className="flex items-center gap-2 overflow-hidden rounded-lg border border-border bg-surface px-3">
                  <LocationArrow className="h-4 w-4 shrink-0 text-muted" />
                  <Input
                    placeholder="City, Country"
                    className="min-w-0 border-0 bg-transparent shadow-none"
                  />
                </div>
                <FieldError />
              </TextField>
            </div>

            {/* Row 3: Employee Count + Logo Upload */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Select
                isRequired
                fullWidth
                name="employeeCount"
                placeholder="1-10 employees"
              >
                <Label>Employee Count Range</Label>
                <Select.Trigger>
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>
                <FieldError />
                <Select.Popover>
                  <ListBox>
                    {EMPLOYEE_RANGES.map((r) => (
                      <ListBox.Item key={r.id} id={r.id} textValue={r.label}>
                        {r.label}
                      </ListBox.Item>
                    ))}
                  </ListBox>
                </Select.Popover>
              </Select>

              {/* Logo Upload */}
              <div className="flex flex-col gap-1">
                <Label>Company Logo</Label>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-3 rounded-lg border border-dashed border-border bg-surface px-3 py-2.5 text-left transition-colors hover:bg-surface-secondary"
                >
                  {logoPreview ? (
                    <img
                      src={logoPreview}
                      alt="Logo preview"
                      className="h-10 w-10 shrink-0 rounded-md object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-dashed border-border bg-surface-secondary">
                      <ArrowUpFromSquare className="h-4 w-4 text-muted" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium">
                      {logo ? logo.name : "Upload image"}
                    </p>
                    <p className="text-[10px] text-muted">PNG, JPG up to 5MB</p>
                  </div>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg"
                  className="hidden"
                  onChange={handleLogoChange}
                />
              </div>
            </div>

            {/* Brief Description */}
            <TextField fullWidth name="description">
              <Label>Brief Description</Label>
              <TextArea
                placeholder="Tell us about your company's mission and culture..."
                rows={4}
                fullWidth
              />
            </TextField>
          </Fieldset.Group>

          <Fieldset.Actions className="flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="ghost"
              onPress={onCancel}
              isDisabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              color="primary"
              isLoading={isSubmitting}
              className="w-full sm:w-auto"
            >
              {isSubmitting ? "Registering..." : "Register Company"}
            </Button>
          </Fieldset.Actions>
        </Fieldset>
      </Form>
    </div>
  );
}
