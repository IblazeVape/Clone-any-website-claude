"use client";

import { useState } from "react";
import { Loader2, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CONTACT_ADDRESS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
} from "@/lib/site-data";

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Please enter a valid email.";
    if (!form.phone.trim()) next.phone = "Phone number is required.";
    if (!form.message.trim()) next.message = "Message is required.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError("");
    setSuccess(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = (await res.json()) as { success: boolean; message: string };

      if (!result.success) {
        setSubmitError(result.message);
        return;
      }

      setSuccess(true);
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="mt-1.5"
          required
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-500" role="alert">
            {errors.name}
          </p>
        )}
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="mt-1.5"
          required
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-500" role="alert">
            {errors.email}
          </p>
        )}
      </div>
      <div>
        <Label htmlFor="phone">Phone</Label>
        <Input
          id="phone"
          type="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="mt-1.5"
          required
        />
        {errors.phone && (
          <p className="mt-1 text-sm text-red-500" role="alert">
            {errors.phone}
          </p>
        )}
      </div>
      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-1.5"
          rows={5}
          required
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-500" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      {submitError && (
        <p className="text-sm text-red-500" role="alert">
          {submitError}
        </p>
      )}
      {success && (
        <p className="text-sm text-brand-gold" role="status">
          Your message has been sent. We will respond shortly.
        </p>
      )}

      <Button
        type="submit"
        disabled={submitting}
        className="w-full bg-brand-gold text-brand-black hover:bg-brand-gold-light sm:w-auto"
      >
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Sending…
          </>
        ) : (
          "Send message"
        )}
      </Button>
    </form>
  );
}

export function ContactInfo() {
  return (
    <div className="space-y-6">
      <div className="flex gap-3">
        <MapPin className="mt-0.5 size-5 shrink-0 text-brand-gold" />
        <div>
          <h3 className="font-medium text-brand-text">Address</h3>
          <p className="mt-1 text-sm text-brand-muted">{CONTACT_ADDRESS}</p>
        </div>
      </div>
      <div className="flex gap-3">
        <Phone className="mt-0.5 size-5 shrink-0 text-brand-gold" />
        <div>
          <h3 className="font-medium text-brand-text">Phone</h3>
          <a
            href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
            className="mt-1 text-sm text-brand-muted hover:text-brand-gold"
          >
            {CONTACT_PHONE}
          </a>
        </div>
      </div>
      <div className="flex gap-3">
        <Mail className="mt-0.5 size-5 shrink-0 text-brand-gold" />
        <div>
          <h3 className="font-medium text-brand-text">Email</h3>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-1 text-sm text-brand-muted hover:text-brand-gold"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
      <div>
        <h3 className="font-medium text-brand-text">Opening hours</h3>
        <ul className="mt-2 space-y-1 text-sm text-brand-muted">
          <li>Mon–Fri: 7am–8pm</li>
          <li>Saturday: 8am–6pm</li>
          <li>Sunday: 9am–4pm</li>
        </ul>
      </div>
    </div>
  );
}
