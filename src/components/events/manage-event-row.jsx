"use client";

import Link from "next/link";
import { CalendarDays, MapPin, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatEventDate } from "@/lib/format";

export default function ManageEventRow({ event, onDelete }) {
  return (
    <Card className="flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{event.eventType}</Badge>
          {event.ended && <Badge variant="secondary">Ended</Badge>}
        </div>
        <Link
          href={`/events/${event._id}`}
          className="block truncate text-lg font-semibold hover:underline"
        >
          {event.title}
        </Link>
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <CalendarDays size={15} />
            {formatEventDate(event.eventDate)}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin size={15} />
            {event.location}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 gap-2">
        <Button asChild variant="outline">
          <Link href={`/events/${event._id}/edit`}>
            <Pencil size={16} />
            Update
          </Link>
        </Button>
        <Button variant="destructive" onClick={() => onDelete(event)}>
          <Trash2 size={16} />
          Delete
        </Button>
      </div>
    </Card>
  );
}