import { type } from "arktype";

export const EventStatus = type("'past' | 'live' | 'upcoming'");

export const EventType = type("'dinner' | 'drink' | 'run'");

export const EventCountry = type({
  id: "number",
  name: "string",
});

export const EventCity = type({
  id: "number",
  name: "string",
  country: EventCountry,
});

export const EventZone = type({
  id: "number",
  name: "string",
  city: EventCity,
});

export const Event = type({
  id: "string",
  type: EventType,
  date: "string.date.parse",
  zone: EventZone,
  booked: "number",
  capacity: "number",
  status: EventStatus,
});

export type EventStatus = typeof EventStatus.infer;
export type EventType = typeof EventType.infer;
export type EventCountry = typeof EventCountry.infer;
export type EventCity = typeof EventCity.infer;
export type EventZone = typeof EventZone.infer;
export type Event = typeof Event.infer;
