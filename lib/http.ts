import { Event } from "./events";

export const fetchEvents = async () => {
  const res = await fetch(
    "https://cdn.timeleft.com/frontend-tech-test/events.json",
  );
  if (!res.ok) {
    throw new Error("cannot fetch data");
  }
  return Event.array()(await res.json());
};
