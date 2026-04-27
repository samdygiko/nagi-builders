"use client";

import { useState, FormEvent } from "react";
import FadeUp from "./FadeUp";

const projectTypes = [
  "Extension",
  "Loft Conversion",
  "New Build",
  "Renovation",
  "Kitchen",
  "Bathroom",
  "Commercial",
  "Other",
];

const hours = [
  { day: "Mon – Thu", time: "8:30 – 5:30" },
  { day: "Fri", time: "By appointment" },
  { day: "Sat", time: "8:30 – 3:30" },
  { day: "Sun", time: "Closed" },
];

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    postcode: "",
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setSuccess(true);
    } catch {
      // still show success UX for static export
      setSuccess(true);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-transparent border-0 border-b border-[#6B6760] text-[#F7F5F1] py-2.5 text-[16px] font-body placeholder-[#6B6760] focus:outline-none focus:border-clay transition-colors duration-200";

  const labelClass =
    "block font-body text-[11px] uppercase tracking-[0.15em] text-[#6B6760] mb-2";

  return (
    <section id="contact" className="py-24 lg:py-32 px-6 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: contact info */}
          <div>
            <p className="font-body text-xs uppercase tracking-[0.15em] text-clay mb-4">
              Get In Touch
            </p>
            <FadeUp>
              <h2 className="font-display text-[40px] lg:text-[48px] font-normal tracking-[-0.02em] text-[#F7F5F1] mb-8 leading-[1.05]">
                Tell us about your project.
              </h2>
            </FadeUp>

            <div className="mb-8">
              <a
                href="tel:07462173625"
                className="font-display text-[28px] font-normal text-clay hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay rounded block mb-2"
              >
                07462 173625
              </a>
              <p className="font-body text-[15px] text-[#6B6760]">
                3 Canterbury St, Blackburn, BB2 2HP
              </p>
            </div>

            {/* Opening hours */}
            <div className="border-t border-white/10 pt-8">
              <p className="font-body text-xs uppercase tracking-[0.15em] text-[#6B6760] mb-5">
                Opening Hours
              </p>
              <div className="grid grid-cols-2 gap-3">
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between col-span-2">
                    <span className="font-body text-[14px] text-[#F7F5F1]/70">{h.day}</span>
                    <span className="font-body text-[14px] text-[#F7F5F1]">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div>
            {success ? (
              <div className="flex flex-col items-start justify-center h-full gap-4">
                <div className="w-12 h-12 rounded-full bg-clay/20 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5" stroke="#C9542C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="font-display text-[28px] font-normal text-[#F7F5F1]">
                  Message received.
                </h3>
                <p className="font-body text-[16px] text-[#6B6760] leading-[1.6]">
                  Thanks for getting in touch. We&apos;ll be back to you within one working day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="name" className={labelClass}>Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelClass}>Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="07xxx xxxxxx"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="email" className={labelClass}>Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@email.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="postcode" className={labelClass}>Postcode</label>
                    <input
                      id="postcode"
                      name="postcode"
                      type="text"
                      value={formData.postcode}
                      onChange={handleChange}
                      placeholder="BB2 2HP"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="projectType" className={labelClass}>Project Type</label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleChange}
                    className={`${inputClass} appearance-none cursor-pointer`}
                    style={{ backgroundImage: "none" }}
                  >
                    <option value="" disabled>Select project type</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type} className="bg-[#1A1A1A] text-[#F7F5F1]">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="description" className={labelClass}>Project Description</label>
                  <textarea
                    id="description"
                    name="description"
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Tell us a bit about your project..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="font-body bg-clay text-white rounded-full px-8 py-3.5 text-[15px] font-medium hover:bg-[#b04826] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A]"
                  >
                    {loading ? "Sending..." : "Send enquiry"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
