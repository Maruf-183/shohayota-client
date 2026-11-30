"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import RequireAuth from "@/components/auth/require-auth";
import PageHeading from "@/components/page-heading";
import EventForm from "@/components/events/event-form";
import { apiPrivate } from "@/lib/api";

export default function CreateEventPage() {
  const router = useRouter();

  const handleCreate = async (values) => {
    await apiPrivate("/api/events", {
      method: "POST",
      body: JSON.stringify(values),
    });
    toast.success("Event created successfully!");
    router.push("/events");
  };

  return (
    <RequireAuth>
      <div className="mx-auto max-w-2xl px-4 py-10">
        <PageHeading
          title="Create a new event"
          subtitle="Tell your neighbours what is happening, where and when."
        />
        <EventForm
          submitLabel="Create Event"
          loadingLabel="Creating event..."
          onSubmit={handleCreate}
        />
      </div>
    </RequireAuth>
  );
}