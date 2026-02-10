"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function ContactInline() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <Section id="contact-inline" className="bg-neutral-50">
      <Container>
        <div className="mx-auto max-w-xl">
          <h2 className="text-center text-3xl font-bold text-neutral-900 md:text-4xl">
            Neem contact op
          </h2>
          <p className="mt-4 text-center text-neutral-600">
            Heeft u vragen of wilt u meer weten? Laat uw gegevens achter.
          </p>
          {submitted ? (
            <div className="mt-8 rounded-xl border border-green-200 bg-green-50 p-6 text-center text-green-800">
              Bedankt. We nemen zo snel mogelijk contact met u op.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-neutral-700">
                  Naam *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="mt-1 block w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-neutral-900 focus:border-fcc-primary focus:ring-1 focus:ring-fcc-primary"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-700">
                  E-mail *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-1 block w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-neutral-900 focus:border-fcc-primary focus:ring-1 focus:ring-fcc-primary"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-neutral-700">
                  Bericht *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="mt-1 block w-full rounded-lg border border-neutral-300 px-4 py-2.5 text-neutral-900 focus:border-fcc-primary focus:ring-1 focus:ring-fcc-primary"
                />
              </div>
              <Button type="submit" variant="primary" className="w-full md:w-auto">
                Verstuur
              </Button>
            </form>
          )}
        </div>
      </Container>
    </Section>
  );
}
