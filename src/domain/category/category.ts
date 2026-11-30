import { Issue } from "@domain/issue/issue";

export type CategoryId = string;
export type CategoryType = (typeof categoryTypes)[number];
export const categoryTypes = ["TODO", "IN_PROGRESS", "DONE"] as const;

export const DEFAULT_CATEGORY_TYPE: CategoryType = "TODO";

export const categoryTypeDict: Record<CategoryType, string> = {
  TODO: "To do",
  IN_PROGRESS: "In progress",
  DONE: "Done",
};

export const isValidCategoryType = (type: string): type is CategoryType =>
  categoryTypes.includes(type as CategoryType);

export interface Category {
  id: CategoryId;
  type: CategoryType;
  name: string;
  issues: Issue[];
  order: number;
  createdAt?: number;
  updatedAt?: number;
}
