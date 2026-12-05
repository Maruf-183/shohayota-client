import { CalendarPlus, Search, ShieldCheck, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import SectionHeading from "@/components/section-heading";

const features = [
  {
    icon: CalendarPlus,
    title: "Create events in minutes",
    text: "Add a title, place, date and a photo, and your event is open for neighbours to find and join.",
  },
  {
    icon: Search,
    title: "Find events near you",
    text: "Search by title or location and filter by type, from plantation days to blood donation camps.",
  },
  {
    icon: Users,
    title: "Join with one click",
    text: "Sign up for an event instantly and keep every commitment in one place, sorted by date.",
  },
  {
    icon: ShieldCheck,
    title: "Your events, your control",
    text: "Only you can update or delete the events you create, so your plans stay in your hands.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading
        title="Everything you need to organise a good deed"
        subtitle="Shohayota keeps the planning simple, so more time goes into helping people."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, text }) => (
          <Card key={title} className="h-full gap-3 p-6">
            <div className="flex size-11 items-center justify-center rounded-lg bg-accent text-primary">
              <Icon size={22} />
            </div>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}