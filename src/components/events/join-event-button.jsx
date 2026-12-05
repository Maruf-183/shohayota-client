"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { apiPrivate } from "@/lib/api";

export default function JoinEventButton({ eventId, ended, onJoined }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [joined, setJoined] = useState(false);
  const [checking, setChecking] = useState(false);
  const [loading, setLoading] = useState(false);

  const userId = session?.user?.id;

  useEffect(() => {
    if (!userId) {
      setJoined(false);
      return;
    }

    let cancelled = false;
    setChecking(true);
    apiPrivate(`/api/joins/${eventId}/status`)
      .then((data) => {
        if (!cancelled) setJoined(data.joined);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setChecking(false);
      });

    return () => {
      cancelled = true;
    };
  }, [userId, eventId]);

  const handleJoin = async () => {
    if (!session) {
      toast.error("Please log in to join this event.");
      router.push("/login");
      return;
    }

    setLoading(true);
    try {
      await apiPrivate(`/api/joins/${eventId}`, { method: "POST" });
      setJoined(true);
      toast.success("You have joined this event. See you there!");
      onJoined?.();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (ended) {
    return (
      <Button className="w-full" disabled>
        Event has ended
      </Button>
    );
  }

  if (joined) {
    return (
      <Button className="w-full" variant="secondary" disabled>
        You have joined
      </Button>
    );
  }

  return (
    <Button className="w-full" onClick={handleJoin} disabled={loading || checking}>
      {loading ? "Joining..." : "Join Event"}
    </Button>
  );
}