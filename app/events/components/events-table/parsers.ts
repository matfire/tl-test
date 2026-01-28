import type { SortingState } from "@tanstack/react-table";

export const serializeSorting = (sorting: SortingState) =>
  sorting.map(({ id, desc }) => `${id}:${desc ? "desc" : "asc"}`).join(",");

export const parseSorting = (sortParam: string): SortingState => {
  if (!sortParam) return [];

  return sortParam
    .split(",")
    .map((entry) => {
      const [id, direction] = entry.split(":");
      if (!id) return null;
      return { id, desc: direction === "desc" };
    })
    .filter((entry): entry is SortingState[number] => entry !== null);
};
