"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EVENT_TYPES } from "@/lib/constants";
import { validateEventForm } from "@/lib/validators";
import { toLocalInputValue } from "@/lib/format";

const emptyValues = {
  title: "",
  description: "",
  eventType: "",
  thumbnail: "",
  location: "",
  eventDate: "",
};

function FieldError({ message }) {
  return message ? <p className="text-sm text-destructive">{message}</p> : null;
}

export default function EventForm({
  initialValues,
  submitLabel,
  loadingLabel,
  onSubmit,
}) {
  const [values, setValues] = useState(initialValues || emptyValues);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    setMinDate(toLocalInputValue(new Date().toISOString()));
  }, []);

  const setField = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleChange = (e) => setField(e.target.name, e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const found = validateEventForm(values);
    const firstError = Object.values(found)[0];
    if (firstError) {
      setErrors(found);
      toast.error(firstError);
      return;
    }

    setLoading(true);
    try {
      await onSubmit({
        title: values.title.trim(),
        description: values.description.trim(),
        eventType: values.eventType,
        thumbnail: values.thumbnail.trim(),
        location: values.location.trim(),
        eventDate: new Date(values.eventDate).toISOString(),
      });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="space-y-2">
        <Label htmlFor="title">Event title</Label>
        <Input
          id="title"
          name="title"
          placeholder="Winter clothes distribution at Mirpur 10"
          value={values.title}
          onChange={handleChange}
        />
        <FieldError message={errors.title} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          rows={5}
          placeholder="What will happen, who can join and what should volunteers bring?"
          value={values.description}
          onChange={handleChange}
        />
        <FieldError message={errors.description} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="eventType">Event type</Label>
          <Select
            value={values.eventType}
            onValueChange={(value) => setField("eventType", value)}
          >
            <SelectTrigger id="eventType" className="w-full">
              <SelectValue placeholder="Choose a type" />
            </SelectTrigger>
            <SelectContent>
              {EVENT_TYPES.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError message={errors.eventType} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="eventDate">Date and time</Label>
          <Input
            id="eventDate"
            name="eventDate"
            type="datetime-local"
            min={minDate}
            value={values.eventDate}
            onChange={handleChange}
          />
          <FieldError message={errors.eventDate} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Location</Label>
        <Input
          id="location"
          name="location"
          placeholder="Mirpur 10, Dhaka"
          value={values.location}
          onChange={handleChange}
        />
        <FieldError message={errors.location} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="thumbnail">Thumbnail image URL</Label>
        <Input
          id="thumbnail"
          name="thumbnail"
          placeholder="https://example.com/event-photo.jpg"
          value={values.thumbnail}
          onChange={handleChange}
        />
        <FieldError message={errors.thumbnail} />
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? loadingLabel : submitLabel}
      </Button>
    </form>
  );
}