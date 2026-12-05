"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { validateEmail } from "@/lib/validators";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = validateEmail(email);
    if (message) {
      toast.error(message);
      return;
    }
    toast.success("Thanks for subscribing! We will keep you posted.");
    setEmail("");
  };

  return (
    <section className="mx-auto max-w-6xl px-4 pb-8 pt-4">
      <div className="rounded-2xl bg-accent px-6 py-12 text-center sm:px-12">
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Mail size={22} />
        </div>
        <h2 className="text-3xl font-semibold tracking-tight">
          Never miss a good deed
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
          Get a short note whenever new community events are announced in your
          city. No spam, only invitations.
        </p>
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
          noValidate
        >
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="bg-background"
            aria-label="Email address"
          />
          <Button type="submit">Subscribe</Button>
        </form>
      </div>
    </section>
  );
}