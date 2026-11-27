"use client";

import { useState, type FormEvent } from "react";
import { PACKAGE_OPTIONS } from "@/data/contact";

/** Client-side consultation inquiry form with inline confirmation feedback. */
export function ConsultationForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="consult-name"
            className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-2"
          >
            Full Name *
          </label>
          <input
            id="consult-name"
            name="fullName"
            type="text"
            required
            placeholder="e.g. David Vance"
            className="w-full bg-ice border border-hairline rounded-lg py-3 px-4 text-sm text-navy-900 focus:border-royal focus:ring-0 focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="consult-email"
            className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-2"
          >
            Corporate Email *
          </label>
          <input
            id="consult-email"
            name="email"
            type="email"
            required
            placeholder="david@company.com"
            className="w-full bg-ice border border-hairline rounded-lg py-3 px-4 text-sm text-navy-900 focus:border-royal focus:ring-0 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="consult-phone"
            className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-2"
          >
            WhatsApp / Phone Number *
          </label>
          <input
            id="consult-phone"
            name="phone"
            type="tel"
            required
            placeholder="+971 55 387 2548"
            className="w-full bg-ice border border-hairline rounded-lg py-3 px-4 text-sm text-navy-900 focus:border-royal focus:ring-0 focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="consult-package"
            className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-2"
          >
            Package or Service of Interest
          </label>
          <select
            id="consult-package"
            name="package"
            className="w-full bg-ice border border-hairline rounded-lg py-3 px-4 text-sm text-navy-900 focus:border-royal focus:ring-0 focus:outline-none font-medium"
          >
            {PACKAGE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="consult-notes"
          className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-2"
        >
          Business Activity &amp; Structuring Requirements
        </label>
        <textarea
          id="consult-notes"
          name="notes"
          rows={3}
          placeholder="Tell us about your business activities, target trade license, or number of visas required..."
          className="w-full bg-ice border border-hairline rounded-lg py-3 px-4 text-sm text-navy-900 focus:border-royal focus:ring-0 focus:outline-none resize-none"
        />
      </div>

      <div>
        <button
          type="submit"
          className="w-full sm:w-auto px-8 py-4 bg-emerald hover:bg-emerald-dark text-white text-xs uppercase tracking-widest font-extrabold rounded-lg shadow-md transition-all cursor-pointer"
        >
          Request Free Consultation
        </button>
        <p className="text-[11px] text-slate-500 font-normal mt-3">
          Strictly confidential under UAE corporate privacy laws • Zero sales
          pressure.
        </p>
      </div>

      {submitted && (
        <div
          role="status"
          aria-live="polite"
          className="p-4 rounded-lg border border-emerald bg-emerald-soft text-xs text-navy-900 font-medium"
        >
          Thank you! Your inquiry has been submitted. A senior advisor from
          Manara Global will contact you via WhatsApp or email within 30
          minutes.
        </div>
      )}
    </form>
  );
}

