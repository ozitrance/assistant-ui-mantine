import { ActionIcon, Button, Skeleton } from "@mantine/core";
import {
  AssistantIf,
  ThreadListItemMorePrimitive,
  ThreadListItemPrimitive,
  ThreadListPrimitive,
} from "@assistant-ui/react";
import { ArchiveIcon, MoreHorizontalIcon, PlusIcon } from "lucide-react";
import type { FC } from "react";
import { cn } from "@/lib/utils";
import styles from "./thread-list.module.css";

export const ThreadList: FC = () => {
  return (
    <ThreadListPrimitive.Root
      className={cn(
        styles.threadListRoot,
        "aui-root aui-thread-list-root",
      )}
    >
      <ThreadListNew />
      <AssistantIf condition={({ threads }) => threads.isLoading}>
        <ThreadListSkeleton />
      </AssistantIf>
      <AssistantIf condition={({ threads }) => !threads.isLoading}>
        <ThreadListPrimitive.Items components={{ ThreadListItem }} />
      </AssistantIf>
    </ThreadListPrimitive.Root>
  );
};

const ThreadListNew: FC = () => {
  return (
    <ThreadListPrimitive.New asChild>
      <Button
        variant="outline"
        size="sm"
        fullWidth
        justify="flex-start"
        className={cn(styles.threadListNewButton, "aui-thread-list-new")}
        type="button"
      >
        <PlusIcon className={cn(styles.threadListNewIcon, "aui-thread-list-new-icon")} />
        New Thread
      </Button>
    </ThreadListPrimitive.New>
  );
};

const ThreadListSkeleton: FC = () => {
  return (
    <div className={cn(styles.threadListSkeleton, "aui-thread-list-skeleton-list")}>
      {Array.from({ length: 5 }, (_, i) => (
        <div
          key={i}
          role="status"
          aria-label="Loading threads"
          className={cn(
            styles.threadListSkeletonWrapper,
            "aui-thread-list-skeleton-wrapper",
          )}
        >
          <Skeleton
            className={cn(styles.threadListSkeletonItem, "aui-thread-list-skeleton")}
            height={16}
            radius="sm"
            width="100%"
          />
        </div>
      ))}
    </div>
  );
};

const ThreadListItem: FC = () => {
  return (
    <ThreadListItemPrimitive.Root
      className={cn(styles.threadListItem, "aui-thread-list-item")}
    >
      <ThreadListItemPrimitive.Trigger
        className={cn(styles.threadListItemTrigger, "aui-thread-list-item-trigger")}
      >
        <ThreadListItemPrimitive.Title fallback="New Chat" />
      </ThreadListItemPrimitive.Trigger>
      <ThreadListItemMore />
    </ThreadListItemPrimitive.Root>
  );
};

const ThreadListItemMore: FC = () => {
  return (
    <ThreadListItemMorePrimitive.Root>
      <ThreadListItemMorePrimitive.Trigger asChild>
        <ActionIcon
          variant="subtle"
          size="sm"
          className={cn(styles.threadListItemMoreButton, "aui-thread-list-item-more")}
          aria-label="More options"
          type="button"
        >
          <MoreHorizontalIcon className={styles.threadListItemMoreIcon} />
          <span className={styles.srOnly}>More options</span>
        </ActionIcon>
      </ThreadListItemMorePrimitive.Trigger>
      <ThreadListItemMorePrimitive.Content
        side="bottom"
        align="start"
        className={cn(
          styles.threadListItemMoreContent,
          "aui-thread-list-item-more-content",
        )}
      >
        <ThreadListItemPrimitive.Archive asChild>
          <ThreadListItemMorePrimitive.Item
            className={cn(
              styles.threadListItemMoreItem,
              "aui-thread-list-item-more-item",
            )}
          >
            <ArchiveIcon className={styles.threadListItemMoreItemIcon} />
            Archive
          </ThreadListItemMorePrimitive.Item>
        </ThreadListItemPrimitive.Archive>
      </ThreadListItemMorePrimitive.Content>
    </ThreadListItemMorePrimitive.Root>
  );
};
