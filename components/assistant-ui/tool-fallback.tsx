import type { ToolCallMessagePartComponent } from "@assistant-ui/react";
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  XCircleIcon,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ActionIcon, Box, Group, Paper, Text } from "@mantine/core";
import styles from "./tool-fallback.module.css";

export const ToolFallback: ToolCallMessagePartComponent = ({
  toolName,
  argsText,
  result,
  status,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(true);

  const isCancelled =
    status?.type === "incomplete" && status.reason === "cancelled";
  const cancelledReason =
    isCancelled && status.error
      ? typeof status.error === "string"
        ? status.error
        : JSON.stringify(status.error)
      : null;

  return (
    <Paper
      className={cn(
        styles.root,
        "aui-tool-fallback-root",
        isCancelled && styles.rootCancelled,
      )}
      withBorder
      radius="md"
      p="md"
    >
      <Group className={cn(styles.header, "aui-tool-fallback-header")} gap="sm">
        {isCancelled ? (
          <XCircleIcon className={cn(styles.iconMuted, "aui-tool-fallback-icon")} />
        ) : (
          <CheckIcon className={cn(styles.icon, "aui-tool-fallback-icon")} />
        )}
        <Text
          className={cn(
            styles.title,
            "aui-tool-fallback-title",
            isCancelled && styles.titleCancelled,
          )}
        >
          {isCancelled ? "Cancelled tool: " : "Used tool: "}
          <b>{toolName}</b>
        </Text>
        <ActionIcon
          variant="subtle"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={styles.toggleButton}
          aria-label={isCollapsed ? "Expand tool details" : "Collapse tool details"}
          type="button"
        >
          {isCollapsed ? <ChevronUpIcon /> : <ChevronDownIcon />}
        </ActionIcon>
      </Group>
      {!isCollapsed && (
        <Box className={cn(styles.content, "aui-tool-fallback-content")}>
          {cancelledReason && (
            <Box
              className={cn(
                styles.cancelledRoot,
                "aui-tool-fallback-cancelled-root",
              )}
            >
              <Text
                className={cn(
                  styles.cancelledHeader,
                  "aui-tool-fallback-cancelled-header",
                )}
              >
                Cancelled reason:
              </Text>
              <Text
                className={cn(
                  styles.cancelledReason,
                  "aui-tool-fallback-cancelled-reason",
                )}
              >
                {cancelledReason}
              </Text>
            </Box>
          )}
          <Box
            className={cn(
              styles.argsRoot,
              "aui-tool-fallback-args-root",
              isCancelled && styles.dimmed,
            )}
          >
            <pre className={cn(styles.pre, "aui-tool-fallback-args-value")}>
              {argsText}
            </pre>
          </Box>
          {!isCancelled && result !== undefined && (
            <Box
              className={cn(
                styles.resultRoot,
                "aui-tool-fallback-result-root",
              )}
            >
              <Text
                className={cn(
                  styles.resultHeader,
                  "aui-tool-fallback-result-header",
                )}
              >
                Result:
              </Text>
              <pre
                className={cn(
                  styles.pre,
                  styles.resultContent,
                  "aui-tool-fallback-result-content",
                )}
              >
                {typeof result === "string"
                  ? result
                  : JSON.stringify(result, null, 2)}
              </pre>
            </Box>
          )}
        </Box>
      )}
    </Paper>
  );
};
