"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import RequireAuth from "@/components/auth/require-auth";
import PageHeading from "@/components/page-heading";
import EventForm from "@/components/events/event-form";
import { authClient } from "@/lib/auth-client";
import { apiPrivate, apiPublic } from "@/lib/api";
import { toLocalInputValue } from "@/lib/format";

function EditEvent() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    apiPublic(`/api/events/${id}`)
      .then((data) => {
        if (!cancelled) setEvent(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleUpdate = async (values) => {
    await apiPrivate(`/api/events/${id}`, {
      method: "PUT",
      body: JSON.stringify(values),
    });
    toast.success("Event updated successfully!");
    router.push("/events/manage");
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl space-y-4 px-4 py-10">
        <Skeleton className="h-9 w-64" />
        <Skeleton className="h-72 w-full" />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-lg font-medium">{error || "Event not found."}</p>
        <Button asChild className="mt-4">
          <Link href="/events/manage">Back to Manage Events</Link>
        </Button>
      </div>
    );
  }

  if (event.organizerEmail !== session?.user?.email) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-lg font-medium">You can only update events you created.</p>
        <Button asChild className="mt-4">
          <Link href="/events/manage">Back to Manage Events</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <PageHeading
        title="Update event"
        subtitle="Change the details below. The date must be in the future."
      />
      <EventForm
        initialValues={{
          title: event.title,
          description: event.description,
          eventType: event.eventType,
          thumbnail: event.thumbnail,
          location: event.location,
          eventDate: toLocalInputValue(event.eventDate),
        }}
        submitLabel="Save Changes"
        loadingLabel="Saving..."
        onSubmit={handleUpdate}
      />
    </div>
  );
}

export default function EditEventPage() {
  return (
    <RequireAuth>
      <EditEvent />
    </RequireAuth>
  );
}