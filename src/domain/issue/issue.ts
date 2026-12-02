import { User, UserId } from "../user/user";
import { CategoryType } from "@domain/category/category";
import { Comment } from "../comment/comment";
import { Priority } from "../priority/priority";

export type IssueId = string;
export interface Issue {
  id: UserId;
  name: string;
  description?: string;
  categoryType?: CategoryType;
  reporter: User;
  asignee: User;
  comments: Comment[];
  /**
   * How many comments the issue has, for a caller that needs the count and not the
   * bodies — the board's cards. It is left unset wherever `comments` is loaded in full.
   */
  commentsCount?: number;
  priority: Priority;
  createdAt: number;
  updatedAt: number;
}
