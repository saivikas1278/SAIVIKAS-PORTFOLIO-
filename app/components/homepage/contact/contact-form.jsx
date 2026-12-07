"use client";

import { isValidEmail } from "@/utils/check-email";
import { personalData } from "@/utils/data/personal-data";
import axios from "axios";
import { useState } from "react";
import { TbMailForward } from "react-icons/tb";
import { toast } from "react-toastify";

export default function ContactForm() {
  const [error, setError] = useState({ email: false, required: false });
  const [isLoading, setIsLoading] = useState(false);
  const [userInput, setUserInput] = useState({
    name: "",
    email: "",
    message: "",
  });

  const checkRequired = () => {
    if (userInput.email && userInput.message && userInput.name) {
      setError((prev) => ({ ...prev, required: false }));
    }
  };

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${userInput.name}`);
    const body = encodeURIComponent(
      `Name: ${userInput.name}\nEmail: ${userInput.email}\n\n${userInput.message}`
    );
    window.location.href = `mailto:${personalData.email}?subject=${subject}&body=${body}`;
  };

  const handleSendMail = async (e) => {
    e.preventDefault();

    if (!userInput.email.trim() || !userInput.message.trim() || !userInput.name.trim()) {
      setError({ email: !isValidEmail(userInput.email), required: true });
      return;
    }
    if (!isValidEmail(userInput.email)) {
      setError({ email: true, required: false });
      return;
    }

    setError({ email: false, required: false });

    try {
      setIsLoading(true);
      await axios.post(
        `${process.env.NEXT_PUBLIC_APP_URL || ""}/api/contact`,
        userInput
      );

      toast.success("Message sent successfully!");
      setUserInput({ name: "", email: "", message: "" });
    } catch (err) {
      const data = err?.response?.data;
      if (data?.fallbackMailto) {
        toast.info("Opening your email app to send directly to Sai Vikas.");
        openMailtoFallback();
      } else {
        toast.error(data?.message || "Failed to send message.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-card rounded-3xl p-6 lg:p-7 w-full">
      <div className="space-y-1.5 mb-5">
        <span className="text-xs font-semibold text-[#a855f7] uppercase tracking-widest">
          Message
        </span>
        <h3 className="text-xl font-bold text-white">Send a Direct Note</h3>
        <p className="text-xs text-[#a1a1aa] leading-relaxed">
          Always open to discussing full-stack roles, AI engineering builds, or collaborative projects.
        </p>
      </div>

      <form onSubmit={handleSendMail} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="contact-name" className="text-xs font-medium text-slate-300">
              Your Name
            </label>
            <input
              id="contact-name"
              className="glass-input w-full rounded-xl px-4 py-2.5 text-sm"
              type="text"
              maxLength="100"
              required
              onChange={(e) => setUserInput({ ...userInput, name: e.target.value })}
              onBlur={checkRequired}
              value={userInput.name}
              placeholder="Alex Rivera"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-email" className="text-xs font-medium text-slate-300">
              Your Email
            </label>
            <input
              id="contact-email"
              className="glass-input w-full rounded-xl px-4 py-2.5 text-sm"
              type="email"
              maxLength="100"
              required
              value={userInput.email}
              onChange={(e) => setUserInput({ ...userInput, email: e.target.value })}
              onBlur={() => {
                checkRequired();
                setError((prev) => ({
                  ...prev,
                  email: Boolean(userInput.email) && !isValidEmail(userInput.email),
                }));
              }}
              placeholder="alex@company.com"
            />
            {error.email && (
              <p className="text-xs text-rose-400 mt-1">Please enter a valid email address.</p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-message" className="text-xs font-medium text-slate-300">
            Your Message
          </label>
          <textarea
            id="contact-message"
            className="glass-input w-full rounded-xl px-4 py-2.5 text-sm"
            maxLength="500"
            required
            onChange={(e) => setUserInput({ ...userInput, message: e.target.value })}
            onBlur={checkRequired}
            rows="4"
            value={userInput.message}
            placeholder="Hi Sai, let's connect about..."
          />
        </div>

        <div className="pt-1 flex flex-col gap-3">
          {error.required && (
            <p className="text-xs text-rose-400 text-center">All fields are required.</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-full bg-[#a855f7] hover:bg-[#9333ea] disabled:opacity-50 disabled:cursor-not-allowed text-xs font-bold uppercase tracking-wider text-white flex items-center justify-center gap-2 transition-all duration-200 shadow-[0_8px_25px_-6px_rgba(168,85,247,0.65)] cursor-pointer active:scale-[0.98]"
          >
            {isLoading ? (
              <span>Sending...</span>
            ) : (
              <>
                <span>Send Message</span>
                <TbMailForward size={16} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
