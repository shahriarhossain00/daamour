"use client";

import { useState } from "react";

const initialValues = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const inputClass =
  "w-full rounded-lg border border-[#fcf2f2] bg-[#fdfdfe] px-3 py-4 font-['Manrope',sans-serif] text-[length:clamp(0.8rem,0.97vw,1rem)] leading-5 tracking-[-0.02em] text-[#202020] transition-colors placeholder:text-[#667085] focus:border-[#202020] focus:ring-1 focus:ring-[#202020] focus:outline-none";

function Field({ id, label, required = false, children }) {
  return (
    <div className="flex w-full flex-col gap-2">
      <label
        htmlFor={id}
        className="font-['Plus_Jakarta_Sans',sans-serif] text-sm leading-5 tracking-[-0.02em] text-[#667085]"
      >
        {label}
        {required && <span className="text-[#ef4444]"> *</span>}
      </label>
      {children}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex w-full flex-col gap-6">
      <div className="flex flex-col gap-4">
        <Field id="fullName" label="Full Name" required>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Full name"
            value={values.fullName}
            onChange={handleChange}
            className={inputClass}
          />
        </Field>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field id="email" label="Email" required>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email here..."
              value={values.email}
              onChange={handleChange}
              className={inputClass}
            />
          </Field>

          <Field id="phone" label="Phone" required>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+880"
              value={values.phone}
              onChange={handleChange}
              className={inputClass}
            />
          </Field>
        </div>

        <Field id="subject" label="Subject" required>
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder="Enter subject line..."
            value={values.subject}
            onChange={handleChange}
            className={inputClass}
          />
        </Field>

        <Field id="message" label="Message">
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Message"
            value={values.message}
            onChange={handleChange}
            className={`${inputClass} h-[120px] resize-none`}
          />
        </Field>
      </div>

      <button
        type="submit"
        className="hover-lift flex items-center justify-center gap-2 self-start rounded-full bg-[#202020] px-8 py-4 font-['Manrope',sans-serif] text-base leading-[135%] font-medium text-white shadow-[0px_8px_20px_rgba(107,24,50,0.2),7px_5px_12px_rgba(255,255,255,0.2)_inset,-7px_-5px_12px_#000_inset]"
      >
        Submit
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M4 12h16M14 6l6 6-6 6" />
        </svg>
      </button>
    </form>
  );
}
