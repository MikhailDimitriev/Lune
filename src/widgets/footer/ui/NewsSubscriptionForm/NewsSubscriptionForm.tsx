"use client";

import { useNewsSubscriptionForm } from "~/widgets/footer/model/hooks/useNewsSubscriptionForm";

export const NewsSubscriptionForm = () => {
  const { email, setEmail, submitted, handleSubmit } = useNewsSubscriptionForm();

  return (
    <div>
      <h3 className="mb-6 text-xs font-semibold tracking-[0.25em] text-white/80 uppercase">
        Stay connected
      </h3>

      {submitted ? (
        <p className="text-sm">Thank you for subscribing!</p>
      ) : (
        <>
          <p className="mb-5 text-sm text-white/60">
            Join our universe and get 10% off your first order.
          </p>

          <form onSubmit={handleSubmit} className="relative">
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Your email"
              required
              className="w-full rounded-full border border-gold/25 bg-white/5 py-3 pr-14 pl-5 text-sm text-white placeholder:text-white/40 outline-none transition-colors focus:border-gold"
            />

            <button
              type="submit"
              aria-label="Subscribe"
              className="absolute top-1/2 right-1.5 -translate-y-1/2 rounded-full bg-gold p-2.5 text-dark transition-colors hover:bg-gold-light"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </button>
          </form>
        </>
      )}
    </div>
  );
};
