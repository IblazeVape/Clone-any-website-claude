"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { serviceLabels, type ServiceId } from "@/lib/site-data";
import {
  initialQuoteFormData,
  type QuoteFormData,
} from "@/types/quote";

const stepLabels = ["Service", "Details", "Contact", "Review"];

const serviceOptions: ServiceId[] = [
  "house-move",
  "office-move",
  "single-item",
  "packing",
  "storage",
  "international",
];

interface QuoteFormProps {
  preselectedService?: ServiceId;
}

export function QuoteForm({ preselectedService }: QuoteFormProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<QuoteFormData>(() => ({
    ...initialQuoteFormData,
    service: preselectedService ?? "",
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

type FormSection = Exclude<keyof QuoteFormData, "service" | "agreedToContact">;

  const updateField = <K extends FormSection>(
    section: K,
    field: keyof QuoteFormData[K],
    value: QuoteFormData[K][keyof QuoteFormData[K]],
  ) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
    setErrors((prev) => {
      const key = `${String(section)}.${String(field)}`;
      const next = { ...prev };
      delete next[key];
      delete next.general;
      return next;
    });
  };

  const toggleAccessIssue = (issue: string) => {
    setFormData((prev) => {
      const current = prev.houseMove.accessIssues;
      const updated = current.includes(issue)
        ? current.filter((i) => i !== issue)
        : issue === "None"
          ? ["None"]
          : [...current.filter((i) => i !== "None"), issue];
      return {
        ...prev,
        houseMove: { ...prev.houseMove, accessIssues: updated },
      };
    });
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 0) {
      if (!formData.service) newErrors.general = "Please select a service.";
    }

    if (currentStep === 1) {
      switch (formData.service) {
        case "house-move":
          if (!formData.houseMove.fromPostcode.trim())
            newErrors["houseMove.fromPostcode"] = "Required";
          if (!formData.houseMove.toPostcode.trim())
            newErrors["houseMove.toPostcode"] = "Required";
          if (!formData.houseMove.propertySize)
            newErrors["houseMove.propertySize"] = "Required";
          if (!formData.houseMove.preferredDate)
            newErrors["houseMove.preferredDate"] = "Required";
          if (!formData.houseMove.flexibleDate)
            newErrors["houseMove.flexibleDate"] = "Required";
          if (!formData.houseMove.needsPacking)
            newErrors["houseMove.needsPacking"] = "Required";
          if (!formData.houseMove.needsStorage)
            newErrors["houseMove.needsStorage"] = "Required";
          break;
        case "office-move":
          if (!formData.officeMove.currentPostcode.trim())
            newErrors["officeMove.currentPostcode"] = "Required";
          if (!formData.officeMove.newPostcode.trim())
            newErrors["officeMove.newPostcode"] = "Required";
          if (!formData.officeMove.workstations.trim())
            newErrors["officeMove.workstations"] = "Required";
          if (!formData.officeMove.itEquipment)
            newErrors["officeMove.itEquipment"] = "Required";
          if (!formData.officeMove.outOfHours)
            newErrors["officeMove.outOfHours"] = "Required";
          if (!formData.officeMove.preferredDate)
            newErrors["officeMove.preferredDate"] = "Required";
          break;
        case "single-item":
          if (!formData.singleItem.pickupPostcode.trim())
            newErrors["singleItem.pickupPostcode"] = "Required";
          if (!formData.singleItem.deliveryPostcode.trim())
            newErrors["singleItem.deliveryPostcode"] = "Required";
          if (!formData.singleItem.itemDescription.trim())
            newErrors["singleItem.itemDescription"] = "Required";
          if (!formData.singleItem.dateNeeded)
            newErrors["singleItem.dateNeeded"] = "Required";
          if (!formData.singleItem.pickupGroundFloor)
            newErrors["singleItem.pickupGroundFloor"] = "Required";
          if (!formData.singleItem.deliveryGroundFloor)
            newErrors["singleItem.deliveryGroundFloor"] = "Required";
          break;
        case "packing":
          if (!formData.packing.postcode.trim())
            newErrors["packing.postcode"] = "Required";
          if (!formData.packing.roomsToPack.trim())
            newErrors["packing.roomsToPack"] = "Required";
          if (!formData.packing.hasBoxes)
            newErrors["packing.hasBoxes"] = "Required";
          if (!formData.packing.packingDate)
            newErrors["packing.packingDate"] = "Required";
          break;
        case "storage":
          if (!formData.storage.postcode.trim())
            newErrors["storage.postcode"] = "Required";
          if (!formData.storage.itemsToStore.trim())
            newErrors["storage.itemsToStore"] = "Required";
          if (!formData.storage.volume) newErrors["storage.volume"] = "Required";
          if (!formData.storage.duration)
            newErrors["storage.duration"] = "Required";
          if (!formData.storage.accessRequired)
            newErrors["storage.accessRequired"] = "Required";
          if (!formData.storage.startDate)
            newErrors["storage.startDate"] = "Required";
          break;
        case "international":
          if (!formData.international.fromCountry.trim())
            newErrors["international.fromCountry"] = "Required";
          if (!formData.international.fromPostcode.trim())
            newErrors["international.fromPostcode"] = "Required";
          if (!formData.international.toCountry.trim())
            newErrors["international.toCountry"] = "Required";
          if (!formData.international.toCity.trim())
            newErrors["international.toCity"] = "Required";
          if (!formData.international.propertySize)
            newErrors["international.propertySize"] = "Required";
          if (!formData.international.estimatedVolume.trim())
            newErrors["international.estimatedVolume"] = "Required";
          if (!formData.international.targetDate)
            newErrors["international.targetDate"] = "Required";
          if (!formData.international.customsHelp)
            newErrors["international.customsHelp"] = "Required";
          break;
      }
    }

    if (currentStep === 2) {
      if (!formData.contact.fullName.trim())
        newErrors["contact.fullName"] = "Required";
      if (!formData.contact.email.trim())
        newErrors["contact.email"] = "Required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contact.email))
        newErrors["contact.email"] = "Invalid email";
      if (!formData.contact.phone.trim())
        newErrors["contact.phone"] = "Required";
      if (!formData.contact.hearAbout)
        newErrors["contact.hearAbout"] = "Required";
    }

    if (currentStep === 3) {
      if (!formData.agreedToContact)
        newErrors.agreedToContact = "You must agree to be contacted.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(step)) setStep((s) => Math.min(s + 1, 3));
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 0));

  const handleSubmit = async () => {
    if (!validateStep(3)) return;
    setSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = (await res.json()) as { success: boolean; message: string };

      if (!result.success) {
        setSubmitError(result.message);
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-brand-border bg-brand-card p-8 text-center sm:p-12">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-brand-gold/20 text-brand-gold">
          <Check className="size-8" />
        </div>
        <h2 className="mt-6 font-heading text-2xl font-bold text-brand-text">
          Thank you for your enquiry
        </h2>
        <p className="mt-4 text-brand-muted">
          We&apos;ll be in touch within 2 hours during business hours with your
          personalised quote.
        </p>
        <Link
          href="/booking"
          className="mt-8 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-brand-gold px-6 text-sm font-medium text-brand-black transition-colors hover:bg-brand-gold-light"
        >
          Book a consultation
          <ArrowRight className="size-4" />
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between gap-2">
        {stepLabels.map((label, index) => (
          <div key={label} className="flex flex-1 flex-col items-center gap-2">
            <div
              className={cn(
                "flex size-8 items-center justify-center rounded-full text-sm font-medium",
                index <= step
                  ? "bg-brand-gold text-brand-black"
                  : "border border-brand-border text-brand-muted",
              )}
            >
              {index < step ? <Check className="size-4" /> : index + 1}
            </div>
            <span
              className={cn(
                "hidden text-xs sm:block",
                index <= step ? "text-brand-gold" : "text-brand-muted",
              )}
            >
              {label}
            </span>
          </div>
        ))}
      </div>

      {errors.general && (
        <p className="mb-4 text-sm text-red-500" role="alert">
          {errors.general}
        </p>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="rounded-2xl border border-brand-border bg-brand-card p-6 sm:p-8"
        >
          {step === 0 && (
            <div>
              <h2 className="font-heading text-xl font-bold text-brand-text">
                What service do you need?
              </h2>
              <p className="mt-2 text-sm text-brand-muted">
                Select the type of move or service you require.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {serviceOptions.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, service: id }))
                    }
                    className={cn(
                      "rounded-xl border p-4 text-left transition-all",
                      formData.service === id
                        ? "border-brand-gold bg-brand-gold/10"
                        : "border-brand-border hover:border-brand-gold-muted",
                    )}
                  >
                    <span className="font-medium text-brand-text">
                      {serviceLabels[id]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && formData.service === "house-move" && (
            <ServiceFields title="House move details">
              <Field label="Moving from (postcode)" error={errors["houseMove.fromPostcode"]}>
                <Input
                  value={formData.houseMove.fromPostcode}
                  onChange={(e) =>
                    updateField("houseMove", "fromPostcode", e.target.value)
                  }
                  placeholder="e.g. B12 0AB"
                  required
                />
              </Field>
              <Field label="Moving to (postcode)" error={errors["houseMove.toPostcode"]}>
                <Input
                  value={formData.houseMove.toPostcode}
                  onChange={(e) =>
                    updateField("houseMove", "toPostcode", e.target.value)
                  }
                  placeholder="e.g. CV1 2TT"
                  required
                />
              </Field>
              <Field label="Property size" error={errors["houseMove.propertySize"]}>
                <Select
                  value={formData.houseMove.propertySize}
                  onValueChange={(v) =>
                    updateField("houseMove", "propertySize", v ?? "")
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent>
                    {["Studio", "1 bed", "2 bed", "3 bed", "4 bed", "5 bed+"].map(
                      (s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ),
                    )}
                  </SelectContent>
                </Select>
              </Field>
              <div>
                <Label className="text-brand-text">Access issues at either property?</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["Stairs", "No lift", "Long carry", "Parking restrictions", "None"].map(
                    (issue) => (
                      <button
                        key={issue}
                        type="button"
                        onClick={() => toggleAccessIssue(issue)}
                        className={cn(
                          "rounded-full border px-3 py-1 text-sm transition-colors",
                          formData.houseMove.accessIssues.includes(issue)
                            ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                            : "border-brand-border text-brand-muted",
                        )}
                      >
                        {issue}
                      </button>
                    ),
                  )}
                </div>
              </div>
              <Field label="Preferred move date" error={errors["houseMove.preferredDate"]}>
                <Input
                  type="date"
                  value={formData.houseMove.preferredDate}
                  onChange={(e) =>
                    updateField("houseMove", "preferredDate", e.target.value)
                  }
                  required
                />
              </Field>
              <Field label="Flexible on date?" error={errors["houseMove.flexibleDate"]}>
                <ToggleGroup
                  value={formData.houseMove.flexibleDate}
                  onChange={(v) => updateField("houseMove", "flexibleDate", v)}
                  options={["Yes", "No"]}
                />
              </Field>
              <Field label="Do you need packing?" error={errors["houseMove.needsPacking"]}>
                <ToggleGroup
                  value={formData.houseMove.needsPacking}
                  onChange={(v) => updateField("houseMove", "needsPacking", v)}
                  options={["Yes", "Partial", "No"]}
                />
              </Field>
              <Field label="Do you need storage?" error={errors["houseMove.needsStorage"]}>
                <ToggleGroup
                  value={formData.houseMove.needsStorage}
                  onChange={(v) => updateField("houseMove", "needsStorage", v)}
                  options={["Yes", "No", "Maybe"]}
                />
              </Field>
              <Field label="Anything fragile or high value?">
                <Textarea
                  value={formData.houseMove.fragileItems}
                  onChange={(e) =>
                    updateField("houseMove", "fragileItems", e.target.value)
                  }
                  placeholder="Antiques, artwork, pianos, etc."
                  rows={3}
                />
              </Field>
            </ServiceFields>
          )}

          {step === 1 && formData.service === "office-move" && (
            <ServiceFields title="Office move details">
              <Field label="Current office postcode" error={errors["officeMove.currentPostcode"]}>
                <Input
                  value={formData.officeMove.currentPostcode}
                  onChange={(e) =>
                    updateField("officeMove", "currentPostcode", e.target.value)
                  }
                  required
                />
              </Field>
              <Field label="New office postcode" error={errors["officeMove.newPostcode"]}>
                <Input
                  value={formData.officeMove.newPostcode}
                  onChange={(e) =>
                    updateField("officeMove", "newPostcode", e.target.value)
                  }
                  required
                />
              </Field>
              <Field label="Approx number of workstations" error={errors["officeMove.workstations"]}>
                <Input
                  type="number"
                  min={1}
                  value={formData.officeMove.workstations}
                  onChange={(e) =>
                    updateField("officeMove", "workstations", e.target.value)
                  }
                  required
                />
              </Field>
              <Field label="IT equipment to move?" error={errors["officeMove.itEquipment"]}>
                <ToggleGroup
                  value={formData.officeMove.itEquipment}
                  onChange={(v) => updateField("officeMove", "itEquipment", v)}
                  options={["Yes", "No"]}
                />
              </Field>
              <Field label="Out of hours move needed?" error={errors["officeMove.outOfHours"]}>
                <ToggleGroup
                  value={formData.officeMove.outOfHours}
                  onChange={(v) => updateField("officeMove", "outOfHours", v)}
                  options={["Yes", "No", "Flexible"]}
                />
              </Field>
              <Field label="Preferred date" error={errors["officeMove.preferredDate"]}>
                <Input
                  type="date"
                  value={formData.officeMove.preferredDate}
                  onChange={(e) =>
                    updateField("officeMove", "preferredDate", e.target.value)
                  }
                  required
                />
              </Field>
              <Field label="Additional notes">
                <Textarea
                  value={formData.officeMove.additionalNotes}
                  onChange={(e) =>
                    updateField("officeMove", "additionalNotes", e.target.value)
                  }
                  rows={3}
                />
              </Field>
            </ServiceFields>
          )}

          {step === 1 && formData.service === "single-item" && (
            <ServiceFields title="Single item / Man with a van">
              <Field label="Pickup postcode" error={errors["singleItem.pickupPostcode"]}>
                <Input
                  value={formData.singleItem.pickupPostcode}
                  onChange={(e) =>
                    updateField("singleItem", "pickupPostcode", e.target.value)
                  }
                  required
                />
              </Field>
              <Field label="Delivery postcode" error={errors["singleItem.deliveryPostcode"]}>
                <Input
                  value={formData.singleItem.deliveryPostcode}
                  onChange={(e) =>
                    updateField("singleItem", "deliveryPostcode", e.target.value)
                  }
                  required
                />
              </Field>
              <Field label="What needs moving?" error={errors["singleItem.itemDescription"]}>
                <Textarea
                  value={formData.singleItem.itemDescription}
                  onChange={(e) =>
                    updateField("singleItem", "itemDescription", e.target.value)
                  }
                  required
                  rows={3}
                />
              </Field>
              <Field label="Approx dimensions or weight if known">
                <Input
                  value={formData.singleItem.dimensions}
                  onChange={(e) =>
                    updateField("singleItem", "dimensions", e.target.value)
                  }
                  placeholder="e.g. 2m x 1m, 80kg"
                />
              </Field>
              <Field label="Date needed" error={errors["singleItem.dateNeeded"]}>
                <Input
                  type="date"
                  value={formData.singleItem.dateNeeded}
                  onChange={(e) =>
                    updateField("singleItem", "dateNeeded", e.target.value)
                  }
                  required
                />
              </Field>
              <Field label="Ground floor access at pickup?" error={errors["singleItem.pickupGroundFloor"]}>
                <ToggleGroup
                  value={formData.singleItem.pickupGroundFloor}
                  onChange={(v) => updateField("singleItem", "pickupGroundFloor", v)}
                  options={["Yes", "No"]}
                />
              </Field>
              <Field label="Ground floor access at delivery?" error={errors["singleItem.deliveryGroundFloor"]}>
                <ToggleGroup
                  value={formData.singleItem.deliveryGroundFloor}
                  onChange={(v) => updateField("singleItem", "deliveryGroundFloor", v)}
                  options={["Yes", "No"]}
                />
              </Field>
            </ServiceFields>
          )}

          {step === 1 && formData.service === "packing" && (
            <ServiceFields title="Packing service details">
              <Field label="Address postcode" error={errors["packing.postcode"]}>
                <Input
                  value={formData.packing.postcode}
                  onChange={(e) =>
                    updateField("packing", "postcode", e.target.value)
                  }
                  required
                />
              </Field>
              <Field label="Number of rooms to pack" error={errors["packing.roomsToPack"]}>
                <Input
                  type="number"
                  min={1}
                  value={formData.packing.roomsToPack}
                  onChange={(e) =>
                    updateField("packing", "roomsToPack", e.target.value)
                  }
                  required
                />
              </Field>
              <Field label="Do you have boxes already?" error={errors["packing.hasBoxes"]}>
                <ToggleGroup
                  value={formData.packing.hasBoxes}
                  onChange={(v) => updateField("packing", "hasBoxes", v)}
                  options={["Yes", "No", "Some"]}
                />
              </Field>
              <Field label="Preferred packing date" error={errors["packing.packingDate"]}>
                <Input
                  type="date"
                  value={formData.packing.packingDate}
                  onChange={(e) =>
                    updateField("packing", "packingDate", e.target.value)
                  }
                  required
                />
              </Field>
              <Field label="Move date (if known)">
                <Input
                  type="date"
                  value={formData.packing.moveDate}
                  onChange={(e) =>
                    updateField("packing", "moveDate", e.target.value)
                  }
                />
              </Field>
            </ServiceFields>
          )}

          {step === 1 && formData.service === "storage" && (
            <ServiceFields title="Storage details">
              <Field label="Postcode" error={errors["storage.postcode"]}>
                <Input
                  value={formData.storage.postcode}
                  onChange={(e) =>
                    updateField("storage", "postcode", e.target.value)
                  }
                  required
                />
              </Field>
              <Field label="What do you need to store?" error={errors["storage.itemsToStore"]}>
                <Textarea
                  value={formData.storage.itemsToStore}
                  onChange={(e) =>
                    updateField("storage", "itemsToStore", e.target.value)
                  }
                  required
                  rows={3}
                />
              </Field>
              <Field label="Approx volume" error={errors["storage.volume"]}>
                <Select
                  value={formData.storage.volume}
                  onValueChange={(v) => updateField("storage", "volume", v ?? "")}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select volume" />
                  </SelectTrigger>
                  <SelectContent>
                    {[
                      "Small — a few boxes",
                      "Medium — half a room",
                      "Large — full room",
                      "Extra large — multiple rooms",
                    ].map((v) => (
                      <SelectItem key={v} value={v}>
                        {v}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Duration needed" error={errors["storage.duration"]}>
                <Select
                  value={formData.storage.duration}
                  onValueChange={(v) => updateField("storage", "duration", v ?? "")}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    {[
                      "Less than 1 month",
                      "1–3 months",
                      "3–6 months",
                      "6–12 months",
                      "Long term",
                    ].map((v) => (
                      <SelectItem key={v} value={v}>
                        {v}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Access required during storage?" error={errors["storage.accessRequired"]}>
                <ToggleGroup
                  value={formData.storage.accessRequired}
                  onChange={(v) => updateField("storage", "accessRequired", v)}
                  options={["Yes", "No"]}
                />
              </Field>
              <Field label="Start date" error={errors["storage.startDate"]}>
                <Input
                  type="date"
                  value={formData.storage.startDate}
                  onChange={(e) =>
                    updateField("storage", "startDate", e.target.value)
                  }
                  required
                />
              </Field>
            </ServiceFields>
          )}

          {step === 1 && formData.service === "international" && (
            <ServiceFields title="International move details">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Moving from — country" error={errors["international.fromCountry"]}>
                  <Input
                    value={formData.international.fromCountry}
                    onChange={(e) =>
                      updateField("international", "fromCountry", e.target.value)
                    }
                    placeholder="United Kingdom"
                    required
                  />
                </Field>
                <Field label="Moving from — postcode" error={errors["international.fromPostcode"]}>
                  <Input
                    value={formData.international.fromPostcode}
                    onChange={(e) =>
                      updateField("international", "fromPostcode", e.target.value)
                    }
                    required
                  />
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Moving to — country" error={errors["international.toCountry"]}>
                  <Input
                    value={formData.international.toCountry}
                    onChange={(e) =>
                      updateField("international", "toCountry", e.target.value)
                    }
                    required
                  />
                </Field>
                <Field label="Moving to — city" error={errors["international.toCity"]}>
                  <Input
                    value={formData.international.toCity}
                    onChange={(e) =>
                      updateField("international", "toCity", e.target.value)
                    }
                    required
                  />
                </Field>
              </div>
              <Field label="Property size" error={errors["international.propertySize"]}>
                <Select
                  value={formData.international.propertySize}
                  onValueChange={(v) =>
                    updateField("international", "propertySize", v ?? "")
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent>
                    {["Studio", "1 bed", "2 bed", "3 bed", "4 bed", "5 bed+"].map(
                      (s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ),
                    )}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Estimated volume" error={errors["international.estimatedVolume"]}>
                <Input
                  value={formData.international.estimatedVolume}
                  onChange={(e) =>
                    updateField("international", "estimatedVolume", e.target.value)
                  }
                  placeholder="e.g. 20 cubic metres"
                  required
                />
              </Field>
              <Field label="Target move date" error={errors["international.targetDate"]}>
                <Input
                  type="date"
                  value={formData.international.targetDate}
                  onChange={(e) =>
                    updateField("international", "targetDate", e.target.value)
                  }
                  required
                />
              </Field>
              <Field label="Do you need customs help?" error={errors["international.customsHelp"]}>
                <ToggleGroup
                  value={formData.international.customsHelp}
                  onChange={(v) => updateField("international", "customsHelp", v)}
                  options={["Yes", "No", "Unsure"]}
                />
              </Field>
              <Field label="Special items (art, antiques, vehicles)?">
                <Textarea
                  value={formData.international.specialItems}
                  onChange={(e) =>
                    updateField("international", "specialItems", e.target.value)
                  }
                  rows={3}
                />
              </Field>
            </ServiceFields>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-heading text-xl font-bold text-brand-text">
                Your contact details
              </h2>
              <Field label="Full name" error={errors["contact.fullName"]}>
                <Input
                  value={formData.contact.fullName}
                  onChange={(e) =>
                    updateField("contact", "fullName", e.target.value)
                  }
                  required
                />
              </Field>
              <Field label="Email address" error={errors["contact.email"]}>
                <Input
                  type="email"
                  value={formData.contact.email}
                  onChange={(e) =>
                    updateField("contact", "email", e.target.value)
                  }
                  required
                />
              </Field>
              <Field label="Phone number" error={errors["contact.phone"]}>
                <Input
                  type="tel"
                  value={formData.contact.phone}
                  onChange={(e) =>
                    updateField("contact", "phone", e.target.value)
                  }
                  required
                />
              </Field>
              <Field label="How did you hear about us?" error={errors["contact.hearAbout"]}>
                <Select
                  value={formData.contact.hearAbout}
                  onValueChange={(v) =>
                    updateField("contact", "hearAbout", v ?? "")
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent>
                    {["Google", "Recommendation", "Facebook", "Instagram", "Other"].map(
                      (o) => (
                        <SelectItem key={o} value={o}>
                          {o}
                        </SelectItem>
                      ),
                    )}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Any other information (optional)">
                <Textarea
                  value={formData.contact.additionalInfo}
                  onChange={(e) =>
                    updateField("contact", "additionalInfo", e.target.value)
                  }
                  rows={3}
                />
              </Field>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="font-heading text-xl font-bold text-brand-text">
                Review your request
              </h2>
              <div className="mt-6 space-y-4 rounded-xl border border-brand-border bg-brand-surface p-4 text-sm">
                <SummaryRow
                  label="Service"
                  value={formData.service ? serviceLabels[formData.service] : ""}
                />
                <SummaryRow label="Name" value={formData.contact.fullName} />
                <SummaryRow label="Email" value={formData.contact.email} />
                <SummaryRow label="Phone" value={formData.contact.phone} />
                <SummaryRow
                  label="Heard about us"
                  value={formData.contact.hearAbout}
                />
              </div>
              <div className="mt-6 flex items-start gap-3">
                <Checkbox
                  id="agreedToContact"
                  checked={formData.agreedToContact}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({
                      ...prev,
                      agreedToContact: checked === true,
                    }))
                  }
                />
                <Label htmlFor="agreedToContact" className="text-sm text-brand-muted">
                  I agree to be contacted about my quote request
                </Label>
              </div>
              {errors.agreedToContact && (
                <p className="mt-2 text-sm text-red-500">{errors.agreedToContact}</p>
              )}
              {submitError && (
                <p className="mt-4 text-sm text-red-500" role="alert">
                  {submitError}
                </p>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 flex justify-between gap-4">
        {step > 0 ? (
          <Button
            type="button"
            variant="outline"
            onClick={prevStep}
            className="border-brand-border text-brand-text"
          >
            <ArrowLeft className="size-4" />
            Back
          </Button>
        ) : (
          <div />
        )}
        {step < 3 ? (
          <Button
            type="button"
            onClick={nextStep}
            className="bg-brand-gold text-brand-black hover:bg-brand-gold-light"
          >
            Continue
            <ArrowRight className="size-4" />
          </Button>
        ) : (
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="bg-brand-gold text-brand-black hover:bg-brand-gold-light"
          >
            {submitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Submitting…
              </>
            ) : (
              "Submit quote request"
            )}
          </Button>
        )}
      </div>
    </div>
  );
}

function ServiceFields({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-heading text-xl font-bold text-brand-text">{title}</h2>
      <div className="mt-6 space-y-4">{children}</div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label className="text-brand-text">{label}</Label>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p className="mt-1 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function ToggleGroup({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={cn(
            "rounded-lg border px-4 py-2 text-sm transition-colors",
            value === option
              ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
              : "border-brand-border text-brand-muted hover:border-brand-gold-muted",
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-brand-border pb-2 last:border-0">
      <span className="text-brand-muted">{label}</span>
      <span className="text-right font-medium text-brand-text">{value}</span>
    </div>
  );
}
