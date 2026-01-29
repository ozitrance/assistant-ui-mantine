"use client";

import {
    ArrowDownIcon,
    ArrowUpIcon,
    BotIcon,
    CheckIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
    CopyIcon,
    DownloadIcon,
    LoaderIcon,
    PencilIcon,
    RefreshCwIcon,
    SquareIcon,
    ThumbsDownIcon,
    ThumbsUpIcon,
    Volume2Icon,
} from "lucide-react";
import {
    ActionBarPrimitive,
    AuiIf,
    BranchPickerPrimitive,
    ComposerPrimitive,
    ErrorPrimitive,
    MessagePrimitive,
    ThreadPrimitive,
} from "@assistant-ui/react";
//@ts-ignore
import "@assistant-ui/react-markdown/styles/dot.css";
import {
    ActionIcon,
    Avatar,
    Box,
    Button,
    Group,
    SimpleGrid,
    Stack,
    Text,
    UnstyledButton,
} from "@mantine/core";
import { TooltipIconButton } from "@/components/assistant-ui/tooltip-icon-button";
import { MarkdownText } from "@/components/assistant-ui/markdown-text";
import { ToolFallback } from "@/components/assistant-ui/tool-fallback";
import { Reasoning, ReasoningGroup } from "@/components/assistant-ui/reasoning";
import { Sources } from "@/components/assistant-ui/sources";
import {
    ComposerAddAttachment,
    ComposerAttachments,
    UserMessageAttachments,
} from "@/components/assistant-ui/attachment";
import { cn } from "@/lib/utils";
import { CSSProperties } from "react";
import styles from "./thread.module.css";

export function Thread() {
    return (
        <ThreadPrimitive.Root
            className={cn(styles.threadRoot, "aui-thread-root")}
            style={{
                "--thread-max-width": "44rem",
                "--accent-color": "#8b5cf6",
                "--accent-foreground": "#ffffff",
                fontFamily: "ui-monospace, monospace",
            } as CSSProperties}
        >
            <ThreadPrimitive.Viewport
                turnAnchor="top"
                className={cn(styles.threadViewport, "aui-thread-viewport")}
            >
                <AuiIf condition={({ thread }) => thread.isEmpty}>
                    <ThreadWelcome />
                </AuiIf>

                <ThreadPrimitive.Messages
                    components={{
                        UserMessage,
                        EditComposer,
                        AssistantMessage,
                    }}
                />

                <ThreadPrimitive.ViewportFooter
                    className={cn(styles.threadViewportFooter, "aui-thread-viewport-footer")}
                >
                    <ThreadScrollToBottom />
                    <Composer />
                </ThreadPrimitive.ViewportFooter>
            </ThreadPrimitive.Viewport>
        </ThreadPrimitive.Root>
    );
}

function ThreadWelcome() {
    return (
        <Stack className={cn(styles.threadWelcomeRoot, "aui-thread-welcome-root")}>
            <Stack
                className={cn(styles.threadWelcomeCenter, "aui-thread-welcome-center")}
                justify="center"
            >
                <Box className={cn(styles.threadWelcomeText, "aui-thread-welcome-text")}>
                    <Text className={cn(styles.threadWelcomeTitle, "aui-thread-welcome-title")}>
                        Hello there!
                    </Text>
                    <Text
                        className={cn(
                            styles.threadWelcomeSubtitle,
                            "aui-thread-welcome-subtitle",
                        )}
                    >
                        How can I help you today?
                    </Text>
                </Box>
            </Stack>
            <SimpleGrid
                cols={{ base: 1, md: 2 }}
                spacing="sm"
                className={cn(styles.threadSuggestions, "aui-thread-welcome-suggestions")}
            >
                <ThreadPrimitive.Suggestion
                    prompt="What's the weather in San Francisco?"
                    asChild
                >
                    <UnstyledButton
                        type="button"
                        className={cn(styles.threadSuggestionButton, "aui-thread-suggestion")}
                    >
                        <Text className={cn(styles.threadSuggestionTitle, "aui-thread-suggestion-title")}>
                            What's the weather
                        </Text>
                        <Text className={cn(styles.threadSuggestionSubtitle, "aui-thread-suggestion-subtitle")}>
                            in San Francisco?
                        </Text>
                    </UnstyledButton>
                </ThreadPrimitive.Suggestion>
                <ThreadPrimitive.Suggestion
                    prompt="Explain React hooks like useState"
                    asChild
                >
                    <UnstyledButton
                        type="button"
                        className={cn(styles.threadSuggestionButton, "aui-thread-suggestion")}
                    >
                        <Text className={cn(styles.threadSuggestionTitle, "aui-thread-suggestion-title")}>
                            Explain React hooks
                        </Text>
                        <Text className={cn(styles.threadSuggestionSubtitle, "aui-thread-suggestion-subtitle")}>
                            like useState
                        </Text>
                    </UnstyledButton>
                </ThreadPrimitive.Suggestion>
            </SimpleGrid>
        </Stack>
    );
}

function Composer() {
    return (
        <ComposerPrimitive.Root className={cn(styles.composerRoot, "aui-composer-root")}>
            <ComposerPrimitive.AttachmentDropzone
                className={cn(styles.composerDropzone, "aui-composer-dropzone")}
            >
                <ComposerAttachments />
                <ComposerPrimitive.Input
                    placeholder="Send a message..."
                    className={cn(styles.composerInput, "aui-composer-input")}
                    rows={1}
                    autoFocus
                    aria-label="Message input"
                />
                <ComposerAction />
            </ComposerPrimitive.AttachmentDropzone>
        </ComposerPrimitive.Root>
    );
}

function ComposerAction() {
    return (
        <Group
            className={cn(styles.composerAction, "aui-composer-action")}
            justify="space-between"
            align="center"
        >
            <ComposerAddAttachment />

            <AuiIf condition={({ thread }) => !thread.isRunning}>
                <ComposerPrimitive.Send asChild>
                    <TooltipIconButton
                        tooltip="Send message"
                        side="bottom"
                        type="submit"
                        variant="filled"
                        size="md"
                        radius="xl"
                        className={cn(styles.accentActionIcon, "aui-composer-send")}
                        aria-label="Send message"
                    >
                        <ArrowUpIcon className={styles.iconSm} />
                    </TooltipIconButton>
                </ComposerPrimitive.Send>
            </AuiIf>

            <AuiIf condition={({ thread }) => thread.isRunning}>
                <ComposerPrimitive.Cancel asChild>
                    <ActionIcon
                        type="button"
                        variant="filled"
                        size="md"
                        radius="xl"
                        className={cn(styles.accentActionIcon, "aui-composer-cancel")}
                        aria-label="Stop generating"
                    >
                        <SquareIcon className={cn(styles.squareIcon, "aui-composer-cancel-icon")} />
                    </ActionIcon>
                </ComposerPrimitive.Cancel>
            </AuiIf>
        </Group>
    );
}

function ThreadScrollToBottom() {
    return (
        <ThreadPrimitive.ScrollToBottom asChild>
            <TooltipIconButton
                tooltip="Scroll to bottom"
                variant="outline"
                size="lg"
                radius="xl"
                className={cn(styles.scrollToBottom, "aui-thread-scroll-to-bottom")}
            >
                <ArrowDownIcon className={styles.iconMd} />
            </TooltipIconButton>
        </ThreadPrimitive.ScrollToBottom>
    );
}

function UserMessage() {
    return (
        <MessagePrimitive.Root
            className={cn(styles.userMessageRoot, "aui-user-message-root")}
            data-role="user"
        >
            <UserMessageAttachments />

            <Box className={cn(styles.userMessageBubbleWrapper, "aui-user-message-bubble-wrapper")}>
                <Box className={cn(styles.userMessageBubble, "aui-user-message-bubble")}>
                    <MessagePrimitive.Parts />
                </Box>
                <Box className={cn(styles.userMessageActions, "aui-user-message-actions")}>
                    <UserActionBar />
                </Box>
            </Box>

            <BranchPicker
                className={cn(styles.userMessageBranchPicker, "aui-user-message-branch-picker")}
            />
        </MessagePrimitive.Root>
    );
}

function UserActionBar() {
    return (
        <ActionBarPrimitive.Root
            hideWhenRunning
            autohide="not-last"
            className={cn(styles.userActionBar, "aui-user-action-bar")}
        >
            <ActionBarPrimitive.Edit asChild>
                <TooltipIconButton
                    tooltip="Edit"
                    size="lg"
                    radius="xl"
                    className={cn(styles.userActionButton, "aui-user-action-button")}
                >
                    <PencilIcon className={styles.iconMd} />
                </TooltipIconButton>
            </ActionBarPrimitive.Edit>
        </ActionBarPrimitive.Root>
    );
}

function EditComposer() {
    return (
        <MessagePrimitive.Root className={cn(styles.editComposerRoot, "aui-edit-composer-root")}>
            <ComposerPrimitive.Root className={cn(styles.editComposerInner, "aui-edit-composer-inner")}>
                <ComposerPrimitive.Input
                    className={cn(styles.editComposerInput, "aui-edit-composer-input")}
                    autoFocus
                />
                <Group
                    className={cn(styles.editComposerActions, "aui-edit-composer-actions")}
                    gap="sm"
                    justify="flex-end"
                >
                    <ComposerPrimitive.Cancel asChild>
                        <Button variant="subtle" size="xs">Cancel</Button>
                    </ComposerPrimitive.Cancel>
                    <ComposerPrimitive.Send asChild>
                        <Button size="xs">Update</Button>
                    </ComposerPrimitive.Send>
                </Group>
            </ComposerPrimitive.Root>
        </MessagePrimitive.Root>
    );
}

function AssistantMessage() {
    return (
        <MessagePrimitive.Root
            className={cn(styles.assistantMessageRoot, "aui-assistant-message-root")}
            data-role="assistant"
        >
            <Avatar
                radius="xl"
                size={32}
                className={cn(styles.assistantAvatar, "aui-assistant-avatar")}
            >
                <BotIcon className={styles.iconSm} />
            </Avatar>
            <Box className={cn(styles.assistantMessageBody, "aui-assistant-message-body")}>
                <MessagePrimitive.Parts
                    components={{
                        Text: MarkdownText,
                        tools: { Fallback: ToolFallback },
                        Reasoning,
                        ReasoningGroup,
                        Source: Sources,
                    }} />
                <MessageError />
                <AuiIf condition={({ thread, message }) => thread.isRunning && message.content.length === 0}>
                    <Group className={cn(styles.assistantThinking, "aui-assistant-thinking")} gap="xs">
                        <LoaderIcon className={cn(styles.iconSm, styles.spin)} />
                        <Text size="sm">Thinking...</Text>
                    </Group>
                </AuiIf>
            </Box>

            <Group className={cn(styles.assistantActionsRow, "aui-assistant-actions-row")} gap="xs">
                <BranchPicker />
                <AssistantActionBar />
            </Group>

            <AuiIf condition={({ thread }) => !thread.isRunning}>
                <Group
                    className={cn(styles.assistantSuggestions, "aui-assistant-suggestions")}
                    gap="xs"
                    wrap="wrap"
                >
                    <ThreadPrimitive.Suggestion prompt="Tell me more" asChild>
                        <UnstyledButton
                            type="button"
                            className={cn(styles.assistantSuggestionButton, "aui-assistant-suggestion")}
                        >
                            Tell me more
                        </UnstyledButton>
                    </ThreadPrimitive.Suggestion>
                    <ThreadPrimitive.Suggestion prompt="Can you explain differently?" asChild>
                        <UnstyledButton
                            type="button"
                            className={cn(styles.assistantSuggestionButton, "aui-assistant-suggestion")}
                        >
                            Explain differently
                        </UnstyledButton>
                    </ThreadPrimitive.Suggestion>
                </Group>
            </AuiIf>
        </MessagePrimitive.Root>
    );
}

function MessageError() {
    return (
        <MessagePrimitive.Error>
            <ErrorPrimitive.Root className={cn(styles.messageError, "aui-message-error")}>
                <ErrorPrimitive.Message className={cn(styles.messageErrorText, "aui-message-error-text")} />
            </ErrorPrimitive.Root>
        </MessagePrimitive.Error>
    );
}

function AssistantActionBar() {
    return (
        <ActionBarPrimitive.Root
            hideWhenRunning
            autohide="not-last"
            autohideFloat="single-branch"
            className={cn(styles.assistantActionBar, "aui-assistant-action-bar")}
        >
            <ActionBarPrimitive.Copy asChild>
                <TooltipIconButton tooltip="Copy">
                    <AuiIf condition={({ message }) => message.isCopied}>
                        <CheckIcon className={styles.iconSm} />
                    </AuiIf>
                    <AuiIf condition={({ message }) => !message.isCopied}>
                        <CopyIcon className={styles.iconSm} />
                    </AuiIf>
                </TooltipIconButton>
            </ActionBarPrimitive.Copy>
            <ActionBarPrimitive.ExportMarkdown asChild>
                <TooltipIconButton tooltip="Export as Markdown">
                    <DownloadIcon className={styles.iconSm} />
                </TooltipIconButton>
            </ActionBarPrimitive.ExportMarkdown>
            <ActionBarPrimitive.Reload asChild>
                <TooltipIconButton tooltip="Refresh">
                    <RefreshCwIcon className={styles.iconSm} />
                </TooltipIconButton>
            </ActionBarPrimitive.Reload>
            <ActionBarPrimitive.Speak asChild>
                <TooltipIconButton tooltip="Read aloud">
                    <Volume2Icon className={styles.iconSm} />
                </TooltipIconButton>
            </ActionBarPrimitive.Speak>
            <ActionBarPrimitive.FeedbackPositive asChild>
                <TooltipIconButton tooltip="Good response">
                    <ThumbsUpIcon className={styles.iconSm} />
                </TooltipIconButton>
            </ActionBarPrimitive.FeedbackPositive>
            <ActionBarPrimitive.FeedbackNegative asChild>
                <TooltipIconButton tooltip="Bad response">
                    <ThumbsDownIcon className={styles.iconSm} />
                </TooltipIconButton>
            </ActionBarPrimitive.FeedbackNegative>
        </ActionBarPrimitive.Root>
    );
}

function BranchPicker({ className, ...rest }: { className?: string }) {
    return (
        <BranchPickerPrimitive.Root
            hideWhenSingleBranch
            className={cn(styles.branchPicker, "aui-branch-picker", className)}
            {...rest}
        >
            <BranchPickerPrimitive.Previous asChild>
                <TooltipIconButton tooltip="Previous">
                    <ChevronLeftIcon className={styles.iconSm} />
                </TooltipIconButton>
            </BranchPickerPrimitive.Previous>
            <Text component="span" className={cn(styles.branchPickerText, "aui-branch-picker-text")}>
                <BranchPickerPrimitive.Number /> / <BranchPickerPrimitive.Count />
            </Text>
            <BranchPickerPrimitive.Next asChild>
                <TooltipIconButton tooltip="Next">
                    <ChevronRightIcon className={styles.iconSm} />
                </TooltipIconButton>
            </BranchPickerPrimitive.Next>
        </BranchPickerPrimitive.Root>
    );
}
