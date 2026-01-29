import * as React from "react";
import { Github, MessagesSquare } from "lucide-react";
import Link from "next/link";
import { Anchor, Box, Group, ScrollArea, Stack, Text, ThemeIcon, type BoxProps } from "@mantine/core";
import { ThreadList } from "@/components/assistant-ui/thread-list";
import { cn } from "@/lib/utils";
import styles from "./threadlist-sidebar.module.css";

export function ThreadListSidebar({
  className,
  ...props
}: BoxProps) {
  return (
    <Box
      component="aside"
      className={cn(styles.sidebar, "aui-sidebar", className)}
      {...props}
    >
      <Box className={cn(styles.header, "aui-sidebar-header")}>
        <Group justify="space-between" className="aui-sidebar-header-content">
          <Anchor
            component={Link}
            href="https://assistant-ui.com"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(styles.headerLink, "aui-sidebar-header-link")}
          >
            <Group gap="sm">
              <ThemeIcon
                radius="md"
                size="lg"
                className={cn(
                  styles.headerIconWrapper,
                  "aui-sidebar-header-icon-wrapper",
                )}
              >
                <MessagesSquare className={cn(styles.headerIcon, "aui-sidebar-header-icon")} />
              </ThemeIcon>
              <Stack gap={2} className={cn(styles.headerHeading, "aui-sidebar-header-heading")}>
                <Text fw={600} className={cn(styles.headerTitle, "aui-sidebar-header-title")}>
                  assistant-ui
                </Text>
              </Stack>
            </Group>
          </Anchor>
        </Group>
      </Box>

      <Box className={cn(styles.content, "aui-sidebar-content")}>
        <ScrollArea className={styles.scrollArea}>
          <ThreadList />
        </ScrollArea>
      </Box>

      <Box className={cn(styles.footer, "aui-sidebar-footer")}>
        <Anchor
          component={Link}
          href="https://github.com/assistant-ui/assistant-ui"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(styles.footerLink, "aui-sidebar-footer-link")}
        >
          <Group gap="sm">
            <ThemeIcon
              radius="md"
              size="lg"
              className={cn(
                styles.footerIconWrapper,
                "aui-sidebar-footer-icon-wrapper",
              )}
            >
              <Github className={cn(styles.footerIcon, "aui-sidebar-footer-icon")} />
            </ThemeIcon>
            <Stack gap={2} className={cn(styles.footerHeading, "aui-sidebar-footer-heading")}>
              <Text fw={600} className={cn(styles.footerTitle, "aui-sidebar-footer-title")}>
                GitHub
              </Text>
              <Text size="sm" className={styles.footerSubtitle}>
                View Source
              </Text>
            </Stack>
          </Group>
        </Anchor>
      </Box>
    </Box>
  );
}
