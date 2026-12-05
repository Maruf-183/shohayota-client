"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import RequireAuth from "@/components/auth/require-auth";
import PageHeading from "@/components/page-heading";
import ManageEventRow from "@/components/events/manage-event-row";
import { apiPrivate } from "@/lib/api";

function ManageEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    apiPrivate("/api/events/mine")
      .then((data) => {
        if (cancelled) return;
        const now = new Date();
        setEvents(
          data.map((event) => ({ ...event, ended: new Date(event.eventDate) <= now }))
        );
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
  }, []);

  const handleDelete = async () => {
    if (!target) return;
    setDeleting(true);
    try {
      await apiPrivate(`/api/events/${target._id}`, { method: "DELETE" });
      setEvents((prev) => prev.filter((event) => event._id !== target._id));
      toast.success("Event deleted successfully.");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
      setTarget(null);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <PageHeading
        title="Manage Events"
        subtitle="Update or remove the events you have created."
      />

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-28 w-full rounded-xl" />
          ))}
        </div>
      ) : error ? (
        <p className="rounded-lg border border-destructive/40 p-6 text-center text-destructive">
          {error}
        </p>
      ) : events.length === 0 ? (
        <div className="rounded-lg border border-dashed p-10 text-center">
          <p className="text-lg font-medium">You have not created any event yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Start one and invite your neighbours to join.
          </p>
          <Button asChild className="mt-4">
            <Link href="/events/create">Create an Event</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {events.map((event) => (
            <ManageEventRow key={event._id} event={event} onDelete={setTarget} />
          ))}
        </div>
      )}

      <AlertDialog
        open={Boolean(target)}
        onOpenChange={(open) => {
          if (!open) setTarget(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this event?</AlertDialogTitle>
            <AlertDialogDescription>
              {target?.title} and everyone&apos;s sign-up for it will be removed.
              This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep event</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} disabled={deleting}>
              {deleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default function ManageEventsPage() {
  return (
    <RequireAuth>
      <ManageEvents />
    </RequireAuth>
  );
}