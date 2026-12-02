import { useEffect } from "react";
import { Link } from "react-router";
import cx from "classix";
import { useDrag } from "react-dnd";
import { CategoryId } from "@domain/category/category";
import { Issue, IssueId } from "@domain/issue/issue";
import { PriorityId } from "@domain/priority/priority";
import { User } from "@domain/user/user";
import { CommentIcon } from "@app/components/icons";
import { PriorityIcon } from "@app/components/priority-icon/priority-icon";
import { UserAvatar } from "@app/components/user-avatar/user-avatar";
import { useSortBy } from "@app/hooks/useSortBy";

const priorityRail: Record<PriorityId, string> = {
  low: "border-l-icon-accent-green",
  medium: "border-l-icon-accent-yellow",
  high: "border-l-icon-accent-red",
};

export interface DropItem {
  issueId: IssueId;
  categoryId: CategoryId;
}

export const IssueCard = ({
  issue,
  categoryId,
  isSubmitting,
  handleDragging,
}: Props): JSX.Element => {
  const issueIdPrefix = issue.id.split("-")[0];
  const sortBy = useSortBy();
  const issueLink = sortBy
    ? `issue/${issue.id}?sortBy=${sortBy}`
    : `issue/${issue.id}`;

  type Collected = { isDragging: boolean };

  const [{ isDragging }, dragRef] = useDrag<DropItem, unknown, Collected>(
    () => ({
      type: DRAG_ISSUE_CARD,
      item: {
        issueId: issue.id,
        categoryId,
      },
      collect: (monitor) => ({
        isDragging: !!monitor.isDragging(),
      }),
    }),
    [issue.id]
  );

  useEffect(() => {
    handleDragging(isDragging);
  }, [isDragging, handleDragging]);

  return (
    <div
      ref={
        isSubmitting
          ? undefined
          : (dragRef as unknown as React.Ref<HTMLDivElement>)
      }
    >
      <IssueCardContent
        link={issueLink}
        name={issue.name}
        priorityId={issue.priority.id}
        priorityName={issue.priority.name}
        asignee={issue.asignee}
        commentCount={issue.commentsCount}
        idPrefix={issueIdPrefix}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};

interface Props {
  issue: Issue;
  categoryId: CategoryId;
  isSubmitting: boolean;
  handleDragging: (isDragging: boolean) => void;
}

export const IssueCardContent = ({
  link,
  name,
  priorityId,
  priorityName,
  asignee,
  commentCount,
  idPrefix,
  isSubmitting,
}: IssueCardContentProps): JSX.Element => (
  <div
    style={{ minWidth: "200px" }}
    className={cx(
      "flex w-full cursor-pointer flex-col rounded border-l-[3px] bg-elevation-surface-raised py-3 pl-[9px] pr-3 text-left shadow-xs duration-200 ease-in-out hover:bg-elevation-surface-raised-hovered active:bg-elevation-surface-raised-pressed",
      priorityRail[priorityId],
      isSubmitting && "opacity-50"
    )}
  >
    <Link to={link}>
      <>
        <p className="line-clamp-2 min-h-[48px] w-full text-font">{name}</p>
        <div className="flex items-center justify-between pt-4">
          <span className="flex items-center gap-1">
            <PriorityIcon priority={priorityId} />
            <span className="font-primary-light text-2xs uppercase text-font-subtlest">
              {priorityName}
            </span>
          </span>
          <span className="flex items-center gap-2">
            <span className="text-2xs text-font-subtlest">{idPrefix}</span>
            {commentCount ? (
              <span
                className="flex items-center gap-1 font-primary-light text-2xs text-font-subtlest"
                aria-label={`${commentCount} ${
                  commentCount === 1 ? "comment" : "comments"
                }`}
              >
                <CommentIcon className="opacity-75" />
                <span>{commentCount}</span>
              </span>
            ) : null}
            <UserAvatar
              name={asignee.name}
              image={asignee.image}
              color={asignee.color}
              size={24}
              tooltip
            />
          </span>
        </div>
      </>
    </Link>
  </div>
);

interface IssueCardContentProps {
  link: string;
  name: string;
  priorityId: PriorityId;
  priorityName: string;
  asignee: User;
  /** Omitted or zero leaves the count off the card entirely. */
  commentCount?: number;
  idPrefix: string;
  isSubmitting: boolean;
}

export const DRAG_ISSUE_CARD = "ISSUE_CARD";
