import { describe, expect, it } from "vitest";
import { defaultProjectIds } from "@domain/project/project";
import { getIssue } from "@infrastructure/db/issue";
import { getProject } from "@infrastructure/db/project";

describe("getProject", () => {
  it("counts each board issue's comments, without loading their bodies", async () => {
    const project = await getProject(defaultProjectIds[0]);
    expect(project).not.toBeNull();

    const issues = project?.categories.flatMap((category) => category.issues) ?? [];
    expect(issues.length).toBeGreaterThan(0);

    for (const issue of issues) {
      const panelIssue = await getIssue(issue.id);
      expect(panelIssue).not.toBeNull();
      // the number a card shows is the number of comments the issue panel loads
      expect(issue.commentsCount).toBe(panelIssue?.comments.length);
      // and the board still carries no comment body at all
      expect(issue.comments).toEqual([]);
    }

    // the demo board holds both kinds of issue, so a card shows a count or nothing
    expect(issues.some((issue) => issue.commentsCount === 0)).toBe(true);
    expect(issues.some((issue) => (issue.commentsCount ?? 0) > 0)).toBe(true);
  });
});
