import type { Task } from "@/types";

export const statuses = {
  TODO: { label: "À faire", className: "bg-error-light text-error" },
  IN_PROGRESS: {
    label: "En cours",
    className: "bg-warning-light text-warning",
  },
  DONE: { label: "Terminée", className: "bg-success-light text-success" },
  CANCELLED: { label: "Annulée", className: "bg-grey-200 text-grey-600" },
};

// Transformer un nom en initiales (deux mots maximum) pour les avatars, ex. "Alice Martin" donne "AM"
export function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

// Comparer deux tâches pour les trier par échéance croissante, celles sans échéance passent à la fin
export function byDueDate(a: Task, b: Task) {
  if (a.dueDate === b.dueDate) return 0;
  if (!a.dueDate) return 1;
  if (!b.dueDate) return -1;
  return a.dueDate.localeCompare(b.dueDate);
}
