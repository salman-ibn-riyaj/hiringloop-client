// "use client";

// import React, { useState, useEffect } from "react";
// import Image from "next/image"; 
// import { 
//   Form, 
//   Fieldset, 
//   TextField, 
//   Label, 
//   Input, 
//   TextArea, 
//   Select, 
//   ListBox, 
//   FieldError, 
//   Button,
//   toast
// } from "@heroui/react"; 
//  // অথবা আপনার প্রোজেক্টে ব্যবহৃত টোস্ট লাইব্রেরি
// import { 
//   Building2, 
//   MapPin, 
//   Globe, 
//   Users, 
//   Briefcase, 
//   Pencil, 
//   PlusCircle, 
//   UploadCloud, 
//   Loader2 
// } from "lucide-react";
// import { createCompany } from "@/lib/companies/company";

// const INDUSTRIES = [
//   { id: "technology", label: "Technology" },
//   { id: "finance", label: "Finance & Banking" },
//   { id: "healthcare", label: "Healthcare" },
//   { id: "education", label: "Education" },
// ];

// const EMPLOYEE_RANGES = [
//   { id: "1-10", label: "1-10 employees" },
//   { id: "11-50", label: "11-50 employees" },
//   { id: "51-200", label: "51-200 employees" },
//   { id: "201+", label: "201+ employees" },
// ];

// export default function CompanyProfile({ recruiter, recruiterCompany }) {
//   // 💡 ১. সার্ভার (প্যারেন্ট) থেকে আসা ডেটা সরাসরি ইনিশিয়াল স্টেটে সেট হবে
//   const [company, setCompany] = useState(recruiterCompany);
//   const [isEditing, setIsEditing] = useState(false);
//   const [isLoading, setIsLoading] = useState(false); // সার্ভার থেকে সরাসরি ডেটা আসায় লোডিং এর প্রয়োজন নেই
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [logoUrl, setLogoUrl] = useState(recruiterCompany?.logo || "");
//   const [uploadingLogo, setUploadingLogo] = useState(false);

//   // 💡 ২. অন্য রাউট থেকে ব্যাক করলে বা প্যারেন্ট ডেটা চেঞ্জ হলে যাতে স্টেট সিঙ্ক হয়
//   useEffect(() => {
//     if (recruiterCompany) {
//       setCompany(recruiterCompany);
//       setLogoUrl(recruiterCompany.logo || "");
//     }
//   }, [recruiterCompany]);

//   const handleLogoUpload = async (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     setUploadingLogo(true);
//     const formData = new FormData();
//     formData.append("image", file);

//     try {
//       const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY || "YOUR_IMGBB_API_KEY";
//       const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
//         method: "POST",
//         body: formData,
//       });
//       const data = await response.json();
//       if (data.success) {
//         setLogoUrl(data.data.url);
//       } else {
//         alert("ImgBB upload failed.");
//       }
//     } catch (error) {
//       console.error("Error uploading image to ImgBB:", error);
//     } finally {
//       setUploadingLogo(false);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
  
//     const formData = new FormData(e.currentTarget);
//     const payload = {
//       name: formData.get("name"),
//       industry: formData.get("industry"),
//       website: formData.get("website"),
//       location: formData.get("location"),
//       employeeCount: formData.get("employeeCount"),
//       description: formData.get("description"),
//       logo: logoUrl, 
//       status: "Pending",
//       recruiterId: recruiter?.id
//     };
  
//     try {
//       const savedCompany = await createCompany(payload);
  
//       if (savedCompany) {
//         setCompany({
//           ...payload,
//           _id: savedCompany.insertedId || savedCompany._id
//         });
  
//         setIsEditing(false); 
//         toast('Company registered successfully');
//       }
//     } catch (error) {
//       console.error("Error submitting company:", error);
//     } finally {
//       setIsSubmitting(false); 
//     }
//   };

//   // 💡 ৩. স্ট্যাটাস ছোট হাতের বা বড় হাতের যাই আসুক তা নিখুঁতভাবে হ্যান্ডেল করার জন্য টোলোয়ারকেস ফিক্স
//   const getStatusStyle = (status) => {
//     const currentStatus = status?.toLowerCase();
//     switch (currentStatus) {
//       case "approved":
//         return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
//       case "rejected":
//         return "bg-danger-500/10 text-danger-400 border-danger-500/20";
//       default: 
//         return "bg-warning-500/10 text-warning-400 border-warning-500/20";
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="flex min-h-[400px] items-center justify-center">
//         <Loader2 className="h-8 w-8 animate-spin text-primary" />
//       </div>
//     );
//   }

//   return (
//     <div className="mx-auto max-w-4xl p-6">
      
//       {/* ── ১. Empty State ── */}
//       {!company && !isEditing && (
//         <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface p-12 text-center shadow-sm">
//           <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
//             <Building2 className="h-8 w-8" />
//           </div>
//           <h2 className="text-xl font-bold tracking-tight">No Company Profile Found</h2>
//           <p className="mt-2 max-w-sm text-sm text-muted">
//             You need to register your company details before you can begin posting open job vacancies on HireLoop.
//           </p>
//           <Button
//             color="primary"
//             className="mt-6 font-medium shadow-md"
//             onPress={() => setIsEditing(true)}
//             startContent={<PlusCircle className="h-4 w-4" />}
//           >
//             Register Company
//           </Button>
//         </div>
//       )}

//       {/* ── ২. Details View State ── */}
//       {company && !isEditing && (
//         <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
//           <div className="flex flex-col gap-6 border-b border-border p-6 sm:flex-row sm:items-center sm:justify-between">
//             <div className="flex items-center gap-4">
//               {company.logo ? (
//                 <div className="relative h-16 w-16 overflow-hidden rounded-xl border border-border bg-surface-secondary p-2">
//                   <Image
//                     src={company.logo}
//                     alt={`${company.name} logo`}
//                     fill
//                     sizes="64px"
//                     className="object-contain p-1"
//                     priority
//                   />
//                 </div>
//               ) : (
//                 <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-border bg-surface-secondary text-muted">
//                   <Building2 className="h-8 w-8" />
//                 </div>
//               )}
//               <div>
//                 <div className="flex items-center gap-3">
//                   <h1 className="text-2xl font-bold tracking-tight text-foreground">{company.name}</h1>
//                   <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider ${getStatusStyle(company.status)}`}>
//                     {company.status || "Pending"}
//                   </span>
//                 </div>
//                 <a 
//                   href={company.website} 
//                   target="_blank" 
//                   rel="noreferrer" 
//                   className="text-sm text-primary hover:underline"
//                 >
//                   {company.website?.replace(/^https?:\/\//, "")}
//                 </a>
//               </div>
//             </div>

//             <Button
//               variant="outline"
//               size="sm"
//               onPress={() => {
//                 setLogoUrl(company.logo || ""); // এডিটে চাপ দিলে এক্সিসটিং লোগো প্রিভিউ লোড হবে
//                 setIsEditing(true);
//               }}
//               className="border-border bg-surface-secondary text-sm font-medium hover:bg-neutral-800"
//               startContent={<Pencil className="h-3.5 w-3.5" />}
//             >
//               Edit Details
//             </Button>
//           </div>

//           <div className="grid grid-cols-1 gap-4 border-b border-border bg-surface-secondary p-6 sm:grid-cols-3">
//             <div className="flex items-center gap-3 text-sm">
//               <Briefcase className="h-4 w-4 text-muted" />
//               <div>
//                 <p className="text-xs text-muted">Industry</p>
//                 <p className="font-medium text-foreground capitalize">{company.industry}</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-3 text-sm">
//               <MapPin className="h-4 w-4 text-muted" />
//               <div>
//                 <p className="text-xs text-muted">Headquarters</p>
//                 <p className="font-medium text-foreground">{company.location}</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-3 text-sm">
//               <Users className="h-4 w-4 text-muted" />
//               <div>
//                 <p className="text-xs text-muted">Company Size</p>
//                 <p className="font-medium text-foreground">{company.employeeCount}</p>
//               </div>
//             </div>
//           </div>

//           <div className="p-6">
//             <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">About our Mission & Culture</h3>
//             <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
//               {company.description}
//             </p>
//           </div>
//         </div>
//       )}

//       {/* ── ৩. Form View State ── */}
//       {isEditing && (
//         <Form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-border bg-surface p-6 shadow-md sm:p-10">
//           <Fieldset className="space-y-5">
//             <Fieldset.Legend className="text-xl font-bold tracking-tight text-foreground">
//               {company ? "Modify Corporate Identity" : "Register New Company"}
//               <p className="text-xs font-normal text-muted mt-1">
//                 Enter your business details to start hiring on HireLoop.
//               </p>
//             </Fieldset.Legend>

//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//               <TextField isRequired fullWidth name="name" defaultValue={company?.name}>
//                 <Label>Company Name</Label>
//                 <Input placeholder="e.g. Acme Corp" />
//                 <FieldError />
//               </TextField>

//               <Select
//                 isRequired
//                 fullWidth
//                 name="industry"
//                 placeholder="Select industry"
//                 defaultSelectedKeys={company?.industry ? [company.industry] : undefined}
//               >
//                 <Label>Industry / Category</Label>
//                 <Select.Trigger>
//                   <Select.Value />
//                   <Select.Indicator />
//                 </Select.Trigger>
//                 <FieldError />
//                 <Select.Popover>
//                   <ListBox>
//                     {INDUSTRIES.map((ind) => (
//                       <ListBox.Item key={ind.id} id={ind.id} textValue={ind.label}>
//                         {ind.label}
//                       </ListBox.Item>
//                     ))}
//                   </ListBox>
//                 </Select.Popover>
//               </Select>
//             </div>

//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//               <TextField isRequired fullWidth name="website" type="url" defaultValue={company?.website || "https://"}>
//                 <Label>Website URL</Label>
//                 <div className="flex overflow-hidden rounded-lg border border-border bg-surface">
//                   <span className="flex items-center border-r border-border bg-surface-secondary px-3 text-xs text-muted select-none">
//                     <Globe className="h-3.5 w-3.5" />
//                   </span>
//                   <Input placeholder="www.company.com" className="min-w-0 border-0 bg-transparent shadow-none" />
//                 </div>
//                 <FieldError />
//               </TextField>

//               <TextField isRequired fullWidth name="location" defaultValue={company?.location}>
//                 <Label>Location</Label>
//                 <div className="flex items-center gap-2 overflow-hidden rounded-lg border border-border bg-surface px-3">
//                   <MapPin className="h-4 w-4 shrink-0 text-muted" />
//                   <Input placeholder="City, Country" className="min-w-0 border-0 bg-transparent shadow-none" />
//                 </div>
//                 <FieldError />
//               </TextField>
//             </div>

//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//               <Select
//                 isRequired
//                 fullWidth
//                 name="employeeCount"
//                 placeholder="Select scaling target"
//                 defaultSelectedKeys={company?.employeeCount ? [company.employeeCount] : undefined}
//               >
//                 <Label>Employee Count Range</Label>
//                 <Select.Trigger>
//                   <Select.Value />
//                   <Select.Indicator />
//                 </Select.Trigger>
//                 <FieldError />
//                 <Select.Popover>
//                   <ListBox>
//                     {EMPLOYEE_RANGES.map((range) => (
//                       <ListBox.Item key={range.id} id={range.id} textValue={range.label}>
//                         {range.label}
//                       </ListBox.Item>
//                     ))}
//                   </ListBox>
//                 </Select.Popover>
//               </Select>

//               {/* Logo Upload Section */}
//               <div className="flex flex-col gap-1.5">
//                 <span className="text-sm font-medium text-foreground">Company Logo</span>
//                 <div className="flex items-center gap-4 rounded-xl border border-dashed border-border bg-surface-secondary p-3">
//                   <label className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted hover:text-primary transition-colors relative overflow-hidden">
//                     {uploadingLogo ? (
//                       <Loader2 className="h-5 w-5 animate-spin text-primary" />
//                     ) : logoUrl ? (
//                       <Image 
//                         src={logoUrl} 
//                         alt="Preview" 
//                         fill
//                         sizes="48px"
//                         className="object-contain p-1" 
//                       />
//                     ) : (
//                       <UploadCloud className="h-5 w-5" />
//                     )}
//                     <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
//                   </label>
//                   <div className="text-xs">
//                     <p className="font-medium text-muted">
//                       {logoUrl ? "Logo uploaded successfully" : "Upload image asset"}
//                     </p>
//                     <p className="text-muted/60">PNG, JPG up to 5MB</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <TextField isRequired fullWidth name="description" defaultValue={company?.description}>
//               <Label>Brief Description</Label>
//               <TextArea
//                 placeholder="Tell us about your company's mission, workspace environment, and engineering culture..."
//                 rows={5}
//                 fullWidth
//               />
//               <FieldError />
//             </TextField>
//           </Fieldset>

//           <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
//             <Button
//               type="button"
//               variant="ghost"
//               onPress={() => setIsEditing(false)}
//               isDisabled={isSubmitting}
//               className="w-full sm:w-auto border-border"
//             >
//               Cancel
//             </Button>
//             <Button
//               type="submit"
//               color="primary"
//               isLoading={isSubmitting}
//               className="w-full sm:w-auto font-medium shadow-md"
//             >
//               {isSubmitting ? "Saving Blueprint..." : company ? "Update Configuration" : "Register Company"}
//             </Button>
//           </div>
//         </Form>
//       )}
//     </div>
//   );
// }

"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image"; 
import { 
  Form, 
  Fieldset, 
  TextField, 
  Label, 
  Input, 
  TextArea, 
  Select, 
  ListBox, 
  FieldError, 
  Button,
  toast
} from "@heroui/react"; 
import { 
  Building2, 
  MapPin, 
  Globe, 
  Users, 
  Briefcase, 
  Pencil, 
  PlusCircle, 
  UploadCloud, 
  Loader2 
} from "lucide-react";
import { createCompany } from "@/lib/companies/company";

const INDUSTRIES = [
  { id: "technology", label: "Technology" },
  { id: "finance", label: "Finance & Banking" },
  { id: "healthcare", label: "Healthcare" },
  { id: "education", label: "Education" },
];

const EMPLOYEE_RANGES = [
  { id: "1-10", label: "1-10 employees" },
  { id: "11-50", label: "11-50 employees" },
  { id: "51-200", label: "51-200 employees" },
  { id: "201+", label: "201+ employees" },
];

export default function CompanyProfile({ recruiter, recruiterCompany }) {
  // _id না থাকলে valid company না — empty object {} হলেও null ধরো
  const normalizeCompany = (data) =>
    data && data._id ? data : null;

  const [company, setCompany] = useState(normalizeCompany(recruiterCompany));
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [logoUrl, setLogoUrl] = useState(recruiterCompany?.logo || "");
  const [uploadingLogo, setUploadingLogo] = useState(false);

  useEffect(() => {
    const normalized = normalizeCompany(recruiterCompany);
    setCompany(normalized);
    setLogoUrl(normalized?.logo || "");
  }, [recruiterCompany]);

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingLogo(true);
    const formData = new FormData();
    formData.append("image", file);

    try {
      const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY || "YOUR_IMGBB_API_KEY";
      const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setLogoUrl(data.data.url);
      } else {
        alert("ImgBB upload failed.");
      }
    } catch (error) {
      console.error("Error uploading image to ImgBB:", error);
    } finally {
      setUploadingLogo(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
  
    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name"),
      industry: formData.get("industry"),
      website: formData.get("website"),
      location: formData.get("location"),
      employeeCount: formData.get("employeeCount"),
      description: formData.get("description"),
      logo: logoUrl, 
      status: "Pending",
      recruiterId: recruiter?.id
    };
  
    try {
      const savedCompany = await createCompany(payload);

      // FIX: insertedId বা _id চেক করো, শুধু truthy না
      const newId = savedCompany?.insertedId || savedCompany?._id;
      if (newId) {
        setCompany({
          ...payload,
          _id: newId
        });
        setIsEditing(false); 
        toast('Company registered successfully');
      }
    } catch (error) {
      console.error("Error submitting company:", error);
    } finally {
      setIsSubmitting(false); 
    }
  };

  const getStatusStyle = (status) => {
    const currentStatus = status?.toLowerCase();
    switch (currentStatus) {
      case "approved":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "rejected":
        return "bg-danger-500/10 text-danger-400 border-danger-500/20";
      default: 
        return "bg-warning-500/10 text-warning-400 border-warning-500/20";
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl p-6">
      
      {/* ── ১. Empty State ── */}
      {!company && !isEditing && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface p-12 text-center shadow-sm">
          <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
            <Building2 className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-bold tracking-tight">No Company Profile Found</h2>
          <p className="mt-2 max-w-sm text-sm text-muted">
            You need to register your company details before you can begin posting open job vacancies on HireLoop.
          </p>
          <Button
            color="primary"
            className="mt-6 font-medium shadow-md"
            onPress={() => setIsEditing(true)}
            startContent={<PlusCircle className="h-4 w-4" />}
          >
            Register Company
          </Button>
        </div>
      )}

      {/* ── ২. Details View State ── */}
      {company && !isEditing && (
        <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
          <div className="flex flex-col gap-6 border-b border-border p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              {company.logo ? (
                <div className="relative h-16 w-16 overflow-hidden rounded-xl border border-border bg-surface-secondary p-2">
                  <Image
                    src={company.logo}
                    alt={`${company.name} logo`}
                    fill
                    sizes="64px"
                    className="object-contain p-1"
                    priority
                  />
                </div>
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-border bg-surface-secondary text-muted">
                  <Building2 className="h-8 w-8" />
                </div>
              )}
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold tracking-tight text-foreground">{company.name}</h1>
                  <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider ${getStatusStyle(company.status)}`}>
                    {company.status || "Pending"}
                  </span>
                </div>
                <a 
                  href={company.website} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-sm text-primary hover:underline"
                >
                  {company.website?.replace(/^https?:\/\//, "")}
                </a>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              onPress={() => {
                setLogoUrl(company.logo || "");
                setIsEditing(true);
              }}
              className="border-border bg-surface-secondary text-sm font-medium hover:bg-neutral-800"
              startContent={<Pencil className="h-3.5 w-3.5" />}
            >
              Edit Details
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4 border-b border-border bg-surface-secondary p-6 sm:grid-cols-3">
            <div className="flex items-center gap-3 text-sm">
              <Briefcase className="h-4 w-4 text-muted" />
              <div>
                <p className="text-xs text-muted">Industry</p>
                <p className="font-medium text-foreground capitalize">{company.industry}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="h-4 w-4 text-muted" />
              <div>
                <p className="text-xs text-muted">Headquarters</p>
                <p className="font-medium text-foreground">{company.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Users className="h-4 w-4 text-muted" />
              <div>
                <p className="text-xs text-muted">Company Size</p>
                <p className="font-medium text-foreground">{company.employeeCount}</p>
              </div>
            </div>
          </div>

          <div className="p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">About our Mission & Culture</h3>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
              {company.description}
            </p>
          </div>
        </div>
      )}

      {/* ── ৩. Form View State ── */}
      {isEditing && (
        <Form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-border bg-surface p-6 shadow-md sm:p-10">
          <Fieldset className="space-y-5">
            <Fieldset.Legend className="text-xl font-bold tracking-tight text-foreground">
              {company ? "Modify Corporate Identity" : "Register New Company"}
              <p className="text-xs font-normal text-muted mt-1">
                Enter your business details to start hiring on HireLoop.
              </p>
            </Fieldset.Legend>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <TextField isRequired fullWidth name="name" defaultValue={company?.name}>
                <Label>Company Name</Label>
                <Input placeholder="e.g. Acme Corp" />
                <FieldError />
              </TextField>

              <Select
                isRequired
                fullWidth
                name="industry"
                placeholder="Select industry"
                defaultSelectedKeys={company?.industry ? [company.industry] : undefined}
              >
                <Label>Industry / Category</Label>
                <Select.Trigger>
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>
                <FieldError />
                <Select.Popover>
                  <ListBox>
                    {INDUSTRIES.map((ind) => (
                      <ListBox.Item key={ind.id} id={ind.id} textValue={ind.label}>
                        {ind.label}
                      </ListBox.Item>
                    ))}
                  </ListBox>
                </Select.Popover>
              </Select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <TextField isRequired fullWidth name="website" type="url" defaultValue={company?.website || "https://"}>
                <Label>Website URL</Label>
                <div className="flex overflow-hidden rounded-lg border border-border bg-surface">
                  <span className="flex items-center border-r border-border bg-surface-secondary px-3 text-xs text-muted select-none">
                    <Globe className="h-3.5 w-3.5" />
                  </span>
                  <Input placeholder="www.company.com" className="min-w-0 border-0 bg-transparent shadow-none" />
                </div>
                <FieldError />
              </TextField>

              <TextField isRequired fullWidth name="location" defaultValue={company?.location}>
                <Label>Location</Label>
                <div className="flex items-center gap-2 overflow-hidden rounded-lg border border-border bg-surface px-3">
                  <MapPin className="h-4 w-4 shrink-0 text-muted" />
                  <Input placeholder="City, Country" className="min-w-0 border-0 bg-transparent shadow-none" />
                </div>
                <FieldError />
              </TextField>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Select
                isRequired
                fullWidth
                name="employeeCount"
                placeholder="Select scaling target"
                defaultSelectedKeys={company?.employeeCount ? [company.employeeCount] : undefined}
              >
                <Label>Employee Count Range</Label>
                <Select.Trigger>
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>
                <FieldError />
                <Select.Popover>
                  <ListBox>
                    {EMPLOYEE_RANGES.map((range) => (
                      <ListBox.Item key={range.id} id={range.id} textValue={range.label}>
                        {range.label}
                      </ListBox.Item>
                    ))}
                  </ListBox>
                </Select.Popover>
              </Select>

              {/* Logo Upload Section */}
              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-foreground">Company Logo</span>
                <div className="flex items-center gap-4 rounded-xl border border-dashed border-border bg-surface-secondary p-3">
                  <label className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted hover:text-primary transition-colors relative overflow-hidden">
                    {uploadingLogo ? (
                      <Loader2 className="h-5 w-5 animate-spin text-primary" />
                    ) : logoUrl ? (
                      <Image 
                        src={logoUrl} 
                        alt="Preview" 
                        fill
                        sizes="48px"
                        className="object-contain p-1" 
                      />
                    ) : (
                      <UploadCloud className="h-5 w-5" />
                    )}
                    <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                  </label>
                  <div className="text-xs">
                    <p className="font-medium text-muted">
                      {logoUrl ? "Logo uploaded successfully" : "Upload image asset"}
                    </p>
                    <p className="text-muted/60">PNG, JPG up to 5MB</p>
                  </div>
                </div>
              </div>
            </div>

            <TextField isRequired fullWidth name="description" defaultValue={company?.description}>
              <Label>Brief Description</Label>
              <TextArea
                placeholder="Tell us about your company's mission, workspace environment, and engineering culture..."
                rows={5}
                fullWidth
              />
              <FieldError />
            </TextField>
          </Fieldset>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="ghost"
              onPress={() => setIsEditing(false)}
              isDisabled={isSubmitting}
              className="w-full sm:w-auto border-border"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              color="primary"
              isLoading={isSubmitting}
              className="w-full sm:w-auto font-medium shadow-md"
            >
              {isSubmitting ? "Saving Blueprint..." : company ? "Update Configuration" : "Register Company"}
            </Button>
          </div>
        </Form>
      )}
    </div>
  );
}