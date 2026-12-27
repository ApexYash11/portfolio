import { ArrowUpRight } from "lucide-react";
import { BookingLink } from "@/components/booking-link";
import { buttonVariants } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

export default function ContactSection() {
  const { email, social } = DATA.contact;
  const handle = new URL(social.X.url).pathname.split("/").filter(Boolean).at(-1);

  return (
    <section id="contact" aria-labelledby="contact-title" className="contact-layout">
      <div>
        <h2 id="contact-title">Get in <em>touch.</em></h2>
        <p className="contact-note">
          Have a question about something I’ve built, or an AI or backend role in mind?
          Send me a note.
        </p>
        <BookingLink className={cn(buttonVariants({ variant: "outline", className: "mt-4 h-10 rounded-sm px-4" }))}>
          Prefer a call? <ArrowUpRight aria-hidden />
        </BookingLink>
      </div>
      <div className="contact-links" data-reveal>
        <a href={`mailto:${email}`}>
          <span><span className="paper-label">Email</span><span className="contact-address">{email}</span></span>
          <ArrowUpRight aria-hidden="true" />
        </a>
        <a href={social.X.url} target="_blank" rel="noopener noreferrer">
          <span><span className="paper-label">Message on X</span><span className="contact-address">@{handle}</span></span>
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
