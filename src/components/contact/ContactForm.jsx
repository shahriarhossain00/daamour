"use client";

import { useState } from "react";
import { sendContactMessage } from "@/lib/api";

const initialValues = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const backendNames = {
  full_name: "fullName",
  email: "email",
  phone: "phone",
  subject: "subject",
  message: "message",
};

const SUCCESS_TEXT = "Thank you for reaching out! Your message has been received.";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[\d\s-]{6,20}$/;

const inputClass =
  "w-full rounded-lg border bg-white px-4 py-3 font-['Manrope',sans-serif] text-sm leading-5 tracking-[-0.02em] text-[#202020] transition-colors placeholder:text-[#667085] hover:border-[#202020]/40 focus:ring-1 focus:outline-none disabled:opacity-60";

const inputState = (error) =>
  error
    ? " border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]"
    : " border-[#202020]/10 focus:border-[#202020] focus:ring-[#202020]";

function validate(values) {
  const errors = {};
  if (!values.fullName.trim()) errors.fullName = "Please enter your full name.";
  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Please enter a valid email.";
  if (!values.phone.trim()) errors.phone = "Please enter your phone number.";
  else if (!PHONE_PATTERN.test(values.phone.trim()))
    errors.phone = "Please enter a valid phone number.";
  if (!values.subject.trim()) errors.subject = "Please enter a subject.";
  if (!values.message.trim()) errors.message = "Please write a message.";
  return errors;
}

function readBackendErrors(data) {
  const errors = {};
  let general = "";

  Object.entries(data && typeof data === "object" ? data : {}).forEach(([key, value]) => {
    const text = [].concat(value).join(" ");
    if (backendNames[key]) errors[backendNames[key]] = text;
    else general = (general ? general + " " : "") + key + ": " + text;
  });

  return { errors, general };
}

function Field({ id, label, error, children }) {
  return (
    <div className="flex w-full flex-col gap-2">
      <label
        htmlFor={id}
        className="font-['Plus_Jakarta_Sans',sans-serif] text-sm leading-5 tracking-[-0.02em] text-[#667085]"
      >
        {label}
        <span className="text-[#ef4444]"> *</span>
      </label>
      {children}
      {error && (
        <p id={id + "-error"} className="font-['Manrope',sans-serif] text-xs text-[#ef4444]">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  const sending = status === "sending";

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (status !== "sending") setStatus("idle");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      await sendContactMessage(values);
      setValues(initialValues);
      setStatus("success");
      setFeedback(SUCCESS_TEXT);
    } catch (error) {
      if (error.status === 400) {
        const { errors: fieldErrors, general } = readBackendErrors(error.data);
        setErrors(fieldErrors);
        setFeedback(general || "Please check the highlighted fields.");
      } else if (error.status) {
        setFeedback("Something went wrong on our side. Please try again later.");
      } else {
        setFeedback("Could not send your message. Please check your connection and try again.");
      }
      setStatus("error");
    }
  }

  const fieldProps = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: handleChange,
    disabled: sending,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? name + "-error" : undefined,
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="flex w-full flex-col gap-6">
      <div className="flex flex-col gap-4">
        <Field id="fullName" label="Full Name" error={errors.fullName}>
          <input
            {...fieldProps("fullName")}
            type="text"
            autoComplete="name"
            placeholder="Full name"
            className={inputClass + inputState(errors.fullName)}
          />
        </Field>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Field id="email" label="Email" error={errors.email}>
            <input
              {...fieldProps("email")}
              type="email"
              autoComplete="email"
              placeholder="Enter your email here..."
              className={inputClass + inputState(errors.email)}
            />
          </Field>

          <Field id="phone" label="Phone" error={errors.phone}>
            <input
              {...fieldProps("phone")}
              type="tel"
              inputMode="tel"
              maxLength={20}
              autoComplete="tel"
              placeholder="+880"
              className={inputClass + inputState(errors.phone)}
            />
          </Field>
        </div>

        <Field id="subject" label="Subject" error={errors.subject}>
          <input
            {...fieldProps("subject")}
            type="text"
            placeholder="Enter subject line..."
            className={inputClass + inputState(errors.subject)}
          />
        </Field>

        <Field id="message" label="Message" error={errors.message}>
          <textarea
            {...fieldProps("message")}
            rows={4}
            placeholder="Message"
            className={inputClass + inputState(errors.message) + " h-[120px] resize-none"}
          />
        </Field>
      </div>

      {feedback && (
        <p
          role={status === "error" ? "alert" : "status"}
          className={
            "rounded-lg px-4 py-3 font-['Manrope',sans-serif] text-sm " +
            (status === "success" ? "bg-[#f0fdf4] text-[#166534]" : "bg-[#fef2f2] text-[#b91c1c]")
          }
        >
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        aria-busy={sending}
        className="hover-lift group flex cursor-pointer items-center justify-center gap-2 self-start rounded-full bg-[#202020] px-8 py-4 font-['Manrope',sans-serif] text-base leading-[135%] font-medium text-white shadow-[0px_8px_20px_rgba(107,24,50,0.2),7px_5px_12px_rgba(255,255,255,0.2)inset,-7px-5px_12px_#000_inset] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {sending ? "Sending..." : "Submit"}
        {sending ? (
          <span
            aria-hidden="true"
            className="size-5 animate-spin rounded-full border-2 border-white/30 border-t-white"
          />
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5 transition-transform duration-300 group-hover:translate-x-1"
          >
            <path d="M4 12h16M14 6l6 6-6 6" />
          </svg>
        )}
      </button>
    </form>
  );
}
