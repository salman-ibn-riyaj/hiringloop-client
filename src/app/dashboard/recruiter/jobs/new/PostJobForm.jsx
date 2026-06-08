"use client";

import { createJob } from "@/lib/actions/jobs";
import { Briefcase, Factory, Calendar, Globe, MapPin } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  Fieldset,
  Form,
  Input,
  Label,
  ListBox,
  Select,
  Switch,
  TextArea,
  TextField,
  toast,
} from "@heroui/react";
import { redirect } from "next/navigation";
import { useState } from "react";

const JOB_CATEGORIES = [
  { id: "engineering", label: "Engineering & Technology" },
  { id: "design", label: "Design & Creative" },
  { id: "marketing", label: "Marketing & Sales" },
  { id: "finance", label: "Finance & Accounting" },
  { id: "hr", label: "Human Resources" },
  { id: "operations", label: "Operations & Management" },
  { id: "customer_support", label: "Customer Support" },
  { id: "legal", label: "Legal & Compliance" },
  { id: "education", label: "Education & Training" },
  { id: "healthcare", label: "Healthcare & Medical" },
  { id: "other", label: "Other" },
];

const JOB_TYPES = [
  { id: "full_time", label: "Full-time" },
  { id: "part_time", label: "Part-time" },
  { id: "contract", label: "Contract" },
  { id: "internship", label: "Internship" },
];

const CURRENCIES = [
  { id: "USD", label: "USD" },
  { id: "EUR", label: "EUR" },
  { id: "GBP", label: "GBP" },
  { id: "BDT", label: "BDT" },
  { id: "INR", label: "INR" },
  { id: "CAD", label: "CAD" },
  { id: "AUD", label: "AUD" },
];

// Replace with real session data
const RECRUITER_COMPANY = {
  name: "Green Earth Foundation",
  approved: true,
};

export default function PostJobForm({ onCancel, onSuccess, company }) {
  const [isRemote, setIsRemote] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  console.log(company, 'from PostJobForm')

  async function handleSubmit(e) {
    e.preventDefault();
    if (!RECRUITER_COMPANY.approved) return;

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    console.log(data, "form Data");

    setIsSubmitting(true);
    // try {
    //   const res = await fetch("/api/recruiter/jobs", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({
    //       ...data,
    //       isRemote,
    //       status: "active",
    //       company: RECRUITER_COMPANY.name,
    //       isPublic: true,
    //     }),
    //   });
    //   if (res.ok) onSuccess?.();
    // } catch (err) {
    //   console.error(err);
    // } finally {
    //   setIsSubmitting(false);
    // }

    const payload = {
      ...data,
      isRemote,
      status: "active",
      companyId: company._id,
      companyName:company.name,
      companyLogo:company.logo,
      isPublic: true,
    };

    const res = await createJob(payload);
    if (res.insertedId) {
      toast.success("Successfully posted job");
      e.target.reset();
      setIsRemote(false);
      redirect("/dashboard/recruiter/jobs");
    }
    setIsSubmitting(false);
  }

  if (!RECRUITER_COMPANY.approved) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
        <Factory className="h-10 w-10 text-muted" />
        <p className="font-semibold">Company Not Approved</p>
        <p className="max-w-xs text-sm text-muted">
          Your company must be approved by admin before you can post jobs.
        </p>
      </div>
    );
  }

  return (
    <Form onSubmit={handleSubmit} className="space-y-5 px-10 py-10">
      {/* ── Section 1: Job Info ── */}
      <Fieldset className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <Fieldset.Legend className="mb-1 flex items-center gap-2 text-sm font-semibold">
          <Briefcase className="h-4 w-4 text-primary" />
          Job Information
        </Fieldset.Legend>

        <Fieldset.Group className="mt-4 space-y-4">
          {/* Job Title — full width */}
          <TextField isRequired fullWidth name="title">
            <Label>Job Title</Label>
            <Input placeholder="e.g. Senior Frontend Engineer" />
            <FieldError />
          </TextField>

          {/* Category + Type */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Select
              isRequired
              fullWidth
              name="category"
              placeholder="Select category"
            >
              <Label>Job Category</Label>
              <Select.Trigger>
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <FieldError />
              <Select.Popover>
                <ListBox>
                  {JOB_CATEGORIES.map((c) => (
                    <ListBox.Item key={c.id} id={c.id} textValue={c.label}>
                      {c.label}
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
            </Select>

            <Select
              isRequired
              fullWidth
              name="jobType"
              placeholder="Select type"
            >
              <Label>Job Type</Label>
              <Select.Trigger>
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <FieldError />
              <Select.Popover>
                <ListBox>
                  {JOB_TYPES.map((t) => (
                    <ListBox.Item key={t.id} id={t.id} textValue={t.label}>
                      {t.label}
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
            </Select>
          </div>

          {/* Salary Min + Max + Currency */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <TextField isRequired name="salaryMin">
              <Label>Min Salary</Label>
              <div className="flex overflow-hidden rounded-lg border border-border bg-surface">
                <span className="flex items-center border-r border-border bg-surface-secondary px-3 text-xs text-muted select-none">
                  $
                </span>
                <Input
                  type="number"
                  placeholder="50,000"
                  min={0}
                  className="min-w-0 border-0 bg-transparent shadow-none"
                />
              </div>
              <FieldError />
            </TextField>

            <TextField isRequired name="salaryMax">
              <Label>Max Salary</Label>
              <div className="flex overflow-hidden rounded-lg border border-border bg-surface">
                <span className="flex items-center border-r border-border bg-surface-secondary px-3 text-xs text-muted select-none">
                  $
                </span>
                <Input
                  type="number"
                  placeholder="80,000"
                  min={0}
                  className="min-w-0 border-0 bg-transparent shadow-none"
                />
              </div>
              <FieldError />
            </TextField>

            <Select isRequired fullWidth name="currency" placeholder="Currency">
              <Label>Currency</Label>
              <Select.Trigger>
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <FieldError />
              <Select.Popover>
                <ListBox>
                  {CURRENCIES.map((c) => (
                    <ListBox.Item key={c.id} id={c.id} textValue={c.label}>
                      {c.label}
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
            </Select>
          </div>

          {/* Remote Toggle */}
          <div className="flex items-center justify-between rounded-xl border border-dashed border-border bg-surface-secondary px-4 py-3">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Globe className="h-4 w-4 text-primary" />
              Remote Position
            </div>
            <Switch
              isSelected={isRemote}
              onChange={(val) => setIsRemote(val)}
              aria-label="Toggle remote"
            >
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
            </Switch>
          </div>

          {/* Location — shown only when not remote */}
          {!isRemote && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <TextField isRequired name="city">
                <Label>City</Label>
                <div className="flex items-center gap-2 overflow-hidden rounded-lg border border-border bg-surface px-3">
                  <MapPin className="h-4 w-4 shrink-0 text-muted" />
                  <Input
                    placeholder="e.g. Dhaka"
                    className="min-w-0 border-0 bg-transparent shadow-none"
                  />
                </div>
                <FieldError />
              </TextField>

              <TextField isRequired name="country">
                <Label>Country</Label>
                <Input placeholder="e.g. Bangladesh" />
                <FieldError />
              </TextField>
            </div>
          )}

          {/* Application Deadline */}
          <TextField isRequired fullWidth name="deadline">
            <Label>Application Deadline</Label>
            <div className="flex items-center gap-2 overflow-hidden rounded-lg border border-border bg-surface px-3">
              <Calendar className="h-4 w-4 shrink-0 text-muted" />
              <Input
                type="date"
                min={new Date().toISOString().split("T")[0]}
                className="min-w-0 border-0 bg-transparent shadow-none"
              />
            </div>
            <FieldError />
          </TextField>
        </Fieldset.Group>
      </Fieldset>

      {/* ── Section 2: Job Description ── */}
      <Fieldset className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <Fieldset.Legend className="mb-1 flex items-center gap-2 text-sm font-semibold">
          <Briefcase className="h-4 w-4 text-primary" />
          Job Description
        </Fieldset.Legend>

        <Fieldset.Group className="mt-4 space-y-4">
          <TextField isRequired fullWidth name="responsibilities">
            <Label>Responsibilities</Label>
            <Description>
              Key duties and responsibilities of this role
            </Description>
            <TextArea
              placeholder={`• Lead the frontend architecture\n• Collaborate with cross-functional teams\n• Conduct code reviews...`}
              rows={5}
              fullWidth
            />
            <FieldError />
          </TextField>

          <TextField isRequired fullWidth name="requirements">
            <Label>Requirements</Label>
            <Description>
              Skills, experience, and qualifications needed
            </Description>
            <TextArea
              placeholder={`• 3+ years of React experience\n• Strong TypeScript skills\n• Experience with REST APIs...`}
              rows={5}
              fullWidth
            />
            <FieldError />
          </TextField>

          <TextField fullWidth name="benefits">
            <Label>
              Benefits{" "}
              <span className="ml-1 text-xs font-normal text-muted">
                (optional)
              </span>
            </Label>
            <Description>Perks and benefits you offer</Description>
            <TextArea
              placeholder={`• Flexible working hours\n• Health insurance\n• Annual performance bonus...`}
              rows={4}
              fullWidth
            />
          </TextField>
        </Fieldset.Group>
      </Fieldset>

      {/* ── Section 3: Company (auto-filled) ── */}
      <Fieldset className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <Fieldset.Legend className="mb-1 flex items-center gap-2 text-sm font-semibold">
          <Factory className="h-4 w-4 text-primary" />
          Company
        </Fieldset.Legend>

        <Fieldset.Group className="mt-4">
          <TextField isDisabled fullWidth name="company">
            <Label>Company Name</Label>
            <Description>
              Auto-filled from your registered & approved company
            </Description>
            <div className="flex items-center gap-2 overflow-hidden rounded-lg border border-border bg-surface-secondary px-3">
              <Factory className="h-4 w-4 shrink-0 text-muted" />
              <Input
                value={RECRUITER_COMPANY.name}
                className="min-w-0 border-0 bg-transparent shadow-none"
              />
            </div>
          </TextField>
        </Fieldset.Group>
      </Fieldset>

      {/* ── Actions ── */}
      <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:justify-end">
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
          {isSubmitting ? "Publishing..." : "Publish Job"}
        </Button>
      </div>
    </Form>
  );
}
