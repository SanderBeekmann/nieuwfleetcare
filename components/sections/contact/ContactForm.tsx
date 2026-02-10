"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <Section className="bg-neutral-50">
      <Container>
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-bold text-neutral-900 md:text-3xl">
            Stuur een bericht
          </h2>
          {submitted ? (
            <div className="mt-8 rounded-xl border border-green-200 bg-green-50 p-6 text-center text-green-800">
              Bedankt voor uw bericht. We nemen zo snel mogelijk contact met u op.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-neutral-700">
                    Naam *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    className="mt-1 block w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-neutral-900 focus:border-fcc-primary focus:ring-1 focus:ring-fcc-primary"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-neutral-700">
                    E-mail *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    className="mt-1 block w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-neutral-900 focus:border-fcc-primary focus:ring-1 focus:ring-fcc-primary"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-phone" className="block text-sm font-medium text-neutral-700">
                  Telefoon
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  className="mt-1 block w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-neutral-900 focus:border-fcc-primary focus:ring-1 focus:ring-fcc-primary"
                />
              </div>
              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-neutral-700">
                  Onderwerp *
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  required
                  className="mt-1 block w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-neutral-900 focus:border-fcc-primary focus:ring-1 focus:ring-fcc-primary"
                >
                  <option value="">Kies een onderwerp</option>
                  <option value="offerte">Offerte aanvragen</option>
                  <option value="demo">Demo of gesprek</option>
                  <option value="partnership">Partnership / servicepartner</option>
                  <option value="overig">Overig</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-neutral-700">
                  Bericht *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  className="mt-1 block w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-neutral-900 focus:border-fcc-primary focus:ring-1 focus:ring-fcc-primary"
                />
              </div>
              <Button type="submit" variant="primary">
                Verstuur
              </Button>
            </form>
          )}
        </div>
      </Container>
    </Section>
  );
}
