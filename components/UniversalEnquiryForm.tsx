"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { ArrowRight } from "./Icons";
import { site } from "@/data/site";

const audiences = [
  "Parent / Guardian",
  "Student",
  "School / Institution",
  "Preschool",
  "CSR / NGO / Organisation",
  "Educator",
  "Other",
] as const;

const gradeOptions = ["Grades 2–5", "Grades 6–8", "Grades 9–10", "Grades 11–12"];
const experienceOptions = [
  "Complete beginner",
  "Has tried Scratch / block coding",
  "Some coding / robotics experience",
  "Comfortable with coding",
  "Already building projects",
];
const interestOptions = [
  "Not sure yet",
  "Coding & Programming",
  "Robotics & Electronics",
  "AI & Future Skills",
  "Apps, Web & Digital Design",
  "3D Design & Making",
  "Data & Advanced CS",
];

export type UniversalEnquiryFormProps = {
  presetAudience?: string;
  presetInquiry?: string;
  source?: string;
  cta?: string;
  variant?: "contact" | "demo" | "school";
  showHeading?: boolean;
  heading?: string;
  eyebrow?: string;
  description?: string;
};

function normalizeInquiry(value: string) {
  const decoded = value.replace(/\+/g, " ").trim();
  const legacyAliases: Record<string, string> = {
    "Program guidance for my child": "Program guidance",
    "Program guidance for me": "Program guidance",
    "Visit the Maker Lab": "Maker Lab visit",
    "Workshop / event enquiry": "Workshop / event",
    "General question": "General enquiry",
  };
  return legacyAliases[decoded] || decoded;
}

function cleanPreset(value: string | null | undefined, options: readonly string[], fallback: string) {
  if (!value) return fallback;
  const normalized = normalizeInquiry(value);
  return options.includes(normalized) ? normalized : fallback;
}

function defaultInquiryForAudience(audience: string) {
  if (audience === "School / Institution") return "School program / Tech Lab";
  if (audience === "Preschool") return "Preschool STEM program";
  if (audience === "CSR / NGO / Organisation") return "CSR / NGO partnership";
  if (audience === "Educator") return "Teacher training";
  if (audience === "Other") return "General enquiry";
  return "Program guidance";
}

function inquiryOptionsForAudience(audience: string): readonly string[] {
  if (audience === "Parent / Guardian" || audience === "Student") {
    return ["Program guidance", "Book a free demo", "Maker Lab visit", "Workshop / event", "General enquiry"];
  }
  if (audience === "School / Institution") {
    return ["School program / Tech Lab", "Teacher training", "Workshop / event", "General enquiry"];
  }
  if (audience === "Preschool") {
    return ["Preschool STEM program", "Teacher training", "Workshop / event", "General enquiry"];
  }
  if (audience === "CSR / NGO / Organisation") {
    return ["CSR / NGO partnership", "School program / Tech Lab", "Workshop / event", "General enquiry"];
  }
  if (audience === "Educator") {
    return ["Teacher training", "Workshop / event", "General enquiry"];
  }
  return ["General enquiry", "Workshop / event", "Maker Lab visit"];
}


export function UniversalEnquiryForm({
  presetAudience = "Parent / Guardian",
  presetInquiry = "Program guidance",
  source = "website",
  cta = "Enquiry form",
  variant = "contact",
  showHeading = true,
  heading,
  eyebrow,
  description,
}: UniversalEnquiryFormProps) {
  const initialAudience = cleanPreset(presetAudience, audiences, "Parent / Guardian");
  const initialInquiryOptions = inquiryOptionsForAudience(initialAudience);
  const [audience, setAudience] = useState(initialAudience);
  const [inquiry, setInquiry] = useState(() => cleanPreset(presetInquiry, initialInquiryOptions, defaultInquiryForAudience(initialAudience)));
  const [grade, setGrade] = useState(gradeOptions[0]);
  const [experience, setExperience] = useState(experienceOptions[0]);
  const [interest, setInterest] = useState(interestOptions[0]);
  const [querySource, setQuerySource] = useState(source);
  const [queryCta, setQueryCta] = useState(cta);

  useEffect(() => {
    const resolvedAudience = cleanPreset(presetAudience, audiences, "Parent / Guardian");
    const resolvedInquiryOptions = inquiryOptionsForAudience(resolvedAudience);
    const resolvedInquiry = cleanPreset(presetInquiry, resolvedInquiryOptions, defaultInquiryForAudience(resolvedAudience));
    setAudience(resolvedAudience);
    setInquiry(resolvedInquiry);
    setQuerySource(source || "");
    setQueryCta(cta || "");
  }, [presetAudience, presetInquiry, source, cta]);

  const availableInquiryOptions = useMemo(() => inquiryOptionsForAudience(audience), [audience]);

  const profile = useMemo(() => {
    const learnerIntent = ["Program guidance", "Book a free demo", "Maker Lab visit"].includes(inquiry);
    if (audience === "School / Institution" || inquiry === "School program / Tech Lab") return "school";
    if (audience === "Preschool" || inquiry === "Preschool STEM program") return "preschool";
    if (audience === "CSR / NGO / Organisation" || inquiry === "CSR / NGO partnership") return "organisation";
    if (audience === "Parent / Guardian" || audience === "Student" || learnerIntent) return "learner";
    return "general";
  }, [audience, inquiry]);

  function onAudienceChange(nextAudience: string) {
    setAudience(nextAudience);
    setInquiry(defaultInquiryForAudience(nextAudience));
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const value = (name: string) => String(form.get(name) || "").trim();
    const resolvedSource = querySource || source || window.location.pathname;
    const resolvedCta = queryCta || cta;

    const lines = [
      "Hello Robotronix™, I would like to connect.",
      "",
      `Enquiry: ${inquiry}`,
      `I am: ${audience}`,
      `Source: ${resolvedSource}`,
      resolvedCta ? `CTA: ${resolvedCta}` : "",
      `Name: ${value("name")}`,
      `Phone: ${value("phone")}`,
    ];

    if (profile === "learner") {
      if (audience !== "Student" && value("context")) lines.push(`Student: ${value("context")}`);
      lines.push(`Grade: ${grade}`, `Experience: ${experience}`, `Interest: ${interest}`);
      if (value("city")) lines.push(`City: ${value("city")}`);
    } else if (profile === "school") {
      lines.push(`School / Institution: ${value("context") || "Not shared"}`);
      if (value("city")) lines.push(`City: ${value("city")}`);
      if (value("role")) lines.push(`Role: ${value("role")}`);
      if (value("ageGroup")) lines.push(`Grades / age group: ${value("ageGroup")}`);
    } else if (profile === "preschool") {
      lines.push(`Preschool: ${value("context") || "Not shared"}`);
      if (value("city")) lines.push(`City: ${value("city")}`);
      if (value("role")) lines.push(`Role: ${value("role")}`);
      if (value("ageGroup")) lines.push(`Age group: ${value("ageGroup")}`);
    } else if (profile === "organisation") {
      lines.push(`Organisation: ${value("context") || "Not shared"}`);
      if (value("city")) lines.push(`City: ${value("city")}`);
      if (value("email")) lines.push(`Email: ${value("email")}`);
      if (value("role")) lines.push(`Role: ${value("role")}`);
    } else {
      if (value("context")) lines.push(`Context: ${value("context")}`);
      if (value("city")) lines.push(`City: ${value("city")}`);
      if (value("email")) lines.push(`Email: ${value("email")}`);
    }

    if (value("details")) lines.push(`Additional details: ${value("details")}`);

    window.open(`${site.whatsappHref}?text=${encodeURIComponent(lines.filter(Boolean).join("\n"))}`, "_blank", "noopener,noreferrer");
  }

  const formEyebrow = eyebrow || (variant === "demo" ? "LEARNER ENQUIRY" : variant === "school" ? "SCHOOL ENQUIRY" : "QUICK ENQUIRY");
  const formHeading = heading || (variant === "demo" ? "Find the right starting point." : variant === "school" ? "Tell us what your school is planning." : "Tell us how we can help.");
  const formDescription = description || (variant === "demo"
    ? "Share the essentials and we’ll prepare a clear next step on WhatsApp."
    : variant === "school"
      ? "A few details are enough to begin. We’ll continue the planning conversation on WhatsApp."
      : "Share a few details and continue on WhatsApp with a prepared message.");

  const submitLabel = inquiry === "Maker Lab visit"
    ? "Plan My Maker Lab Visit"
    : inquiry === "Book a free demo"
      ? "Book My Free Demo"
      : inquiry === "Program guidance"
        ? "Get My Recommendation"
        : variant === "school"
          ? "Discuss a School Program"
          : "Continue on WhatsApp";

  return (
    <form className={`universal-enquiry-form universal-enquiry-form--${variant}`} onSubmit={submit}>
      {showHeading && (
        <div className="universal-enquiry-form__heading">
          <span>{formEyebrow}</span>
          <h2>{formHeading}</h2>
          <p>{formDescription}</p>
        </div>
      )}

      {variant === "contact" && (
        <div className="universal-enquiry-form__row universal-enquiry-form__row--2">
          <label>
            <span className="universal-enquiry-form__label-line">I am</span>
            <select value={audience} onChange={(e) => onAudienceChange(e.target.value)}>
              {audiences.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label>
            <span className="universal-enquiry-form__label-line">How can we help?</span>
            <select value={inquiry} onChange={(e) => setInquiry(e.target.value)}>
              {availableInquiryOptions.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
        </div>
      )}

      <div className="universal-enquiry-form__row universal-enquiry-form__row--2">
        <label>
          <span className="universal-enquiry-form__label-line">Your name</span>
          <input name="name" required autoComplete="name" placeholder="Your name" />
        </label>
        <label>
          <span className="universal-enquiry-form__label-line">Mobile / WhatsApp</span>
          <input name="phone" required inputMode="tel" autoComplete="tel" minLength={8} maxLength={20} pattern="[0-9+() .-]{8,20}" title="Enter a valid phone or WhatsApp number" placeholder="+91" />
        </label>
      </div>

      {profile === "learner" && (
        <>
          {audience === "Student" ? (
            <>
              <div className="universal-enquiry-form__row universal-enquiry-form__row--2">
                <label>
                  <span className="universal-enquiry-form__label-line">Grade</span>
                  <select value={grade} onChange={(e) => setGrade(e.target.value)}>{gradeOptions.map((option) => <option key={option}>{option}</option>)}</select>
                </label>
                <label>
                  <span className="universal-enquiry-form__label-line">Previous experience</span>
                  <select value={experience} onChange={(e) => setExperience(e.target.value)}>{experienceOptions.map((option) => <option key={option}>{option}</option>)}</select>
                </label>
              </div>
              <div className="universal-enquiry-form__row">
                <label>
                  <span className="universal-enquiry-form__label-line">Main interest</span>
                  <select value={interest} onChange={(e) => setInterest(e.target.value)}>{interestOptions.map((option) => <option key={option}>{option}</option>)}</select>
                </label>
              </div>
            </>
          ) : (
            <>
              <div className="universal-enquiry-form__row universal-enquiry-form__row--2">
                <label>
                  <span className="universal-enquiry-form__label-line">Child / Student name <em>Optional</em></span>
                  <input name="context" placeholder="Student name" />
                </label>
                <label>
                  <span className="universal-enquiry-form__label-line">Grade</span>
                  <select value={grade} onChange={(e) => setGrade(e.target.value)}>{gradeOptions.map((option) => <option key={option}>{option}</option>)}</select>
                </label>
              </div>
              <div className="universal-enquiry-form__row universal-enquiry-form__row--2">
                <label>
                  <span className="universal-enquiry-form__label-line">Previous experience</span>
                  <select value={experience} onChange={(e) => setExperience(e.target.value)}>{experienceOptions.map((option) => <option key={option}>{option}</option>)}</select>
                </label>
                <label>
                  <span className="universal-enquiry-form__label-line">Main interest</span>
                  <select value={interest} onChange={(e) => setInterest(e.target.value)}>{interestOptions.map((option) => <option key={option}>{option}</option>)}</select>
                </label>
              </div>
            </>
          )}
          {inquiry === "Maker Lab visit" && (
            <div className="universal-enquiry-form__row">
              <label>
                <span className="universal-enquiry-form__label-line">City <em>Optional</em></span>
                <input name="city" autoComplete="address-level2" placeholder="Delhi, Noida, Gurugram…" />
              </label>
            </div>
          )}
        </>
      )}

      {(profile === "school" || profile === "preschool") && (
        <>
          <div className="universal-enquiry-form__row universal-enquiry-form__row--2">
            <label>
              <span className="universal-enquiry-form__label-line">{profile === "preschool" ? "Preschool name" : "School / Institution"}</span>
              <input name="context" required placeholder={profile === "preschool" ? "Preschool name" : "School name"} />
            </label>
            <label>
              <span className="universal-enquiry-form__label-line">City</span>
              <input name="city" required autoComplete="address-level2" placeholder="City" />
            </label>
          </div>
          <div className="universal-enquiry-form__row universal-enquiry-form__row--2">
            <label>
              <span className="universal-enquiry-form__label-line">Your role</span>
              <input name="role" placeholder="Principal, coordinator, owner…" />
            </label>
            <label>
              <span className="universal-enquiry-form__label-line">{profile === "preschool" ? "Age group" : "Grades / age group"} <em>Optional</em></span>
              <input name="ageGroup" placeholder={profile === "preschool" ? "e.g. Ages 2–6" : "e.g. Grades 2–8"} />
            </label>
          </div>
        </>
      )}

      {profile === "organisation" && (
        <>
          <div className="universal-enquiry-form__row universal-enquiry-form__row--2">
            <label>
              <span className="universal-enquiry-form__label-line">Organisation</span>
              <input name="context" required placeholder="Organisation name" />
            </label>
            <label>
              <span className="universal-enquiry-form__label-line">City <em>Optional</em></span>
              <input name="city" placeholder="City" />
            </label>
          </div>
          <div className="universal-enquiry-form__row universal-enquiry-form__row--2">
            <label>
              <span className="universal-enquiry-form__label-line">Email <em>Optional</em></span>
              <input name="email" type="email" autoComplete="email" placeholder="you@organisation.org" />
            </label>
            <label>
              <span className="universal-enquiry-form__label-line">Your role <em>Optional</em></span>
              <input name="role" placeholder="CSR, program, partnerships…" />
            </label>
          </div>
        </>
      )}

      {profile === "general" && (
        <div className="universal-enquiry-form__row universal-enquiry-form__row--2">
          <label>
            <span className="universal-enquiry-form__label-line">Email <em>Optional</em></span>
            <input name="email" type="email" autoComplete="email" placeholder="you@example.com" />
          </label>
          <label>
            <span className="universal-enquiry-form__label-line">Organisation / context <em>Optional</em></span>
            <input name="context" placeholder="Name or context" />
          </label>
        </div>
      )}

      <div className="universal-enquiry-form__row">
        <label>
          <span className="universal-enquiry-form__label-line">Anything else? <em>Optional</em></span>
          <input name="details" placeholder={profile === "learner" ? "School, city, preferred timing or anything useful…" : "A short note is enough…"} />
        </label>
      </div>

      <button className="button button--primary universal-enquiry-form__submit" type="submit">
        {submitLabel} <ArrowRight size={18} />
      </button>
      <p className="universal-enquiry-form__note">No obligation · Opens WhatsApp with your enquiry ready to review. <a href="/privacy">Privacy Policy</a>.</p>
    </form>
  );
}
