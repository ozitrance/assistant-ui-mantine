"use client";

import {
  createContext,
  memo,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type ComponentPropsWithoutRef,
  type CSSProperties,
} from "react";
import { BrainIcon, ChevronDownIcon } from "lucide-react";
import {
  useScrollLock,
  useAssistantState,
  type ReasoningMessagePartComponent,
  type ReasoningGroupComponent,
} from "@assistant-ui/react";
import { MarkdownText } from "@/components/assistant-ui/markdown-text";
import { cn } from "@/lib/utils";
import { Collapse, UnstyledButton } from "@mantine/core";
import styles from "./reasoning.module.css";

const ANIMATION_DURATION = 200;

type ReasoningVariant = "default" | "outline" | "muted";

export type ReasoningRootProps = Omit<
  ComponentProps<"div">,
  "open" | "onOpenChange"
> & {
  variant?: ReasoningVariant;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    defaultOpen?: boolean;
  };

type ReasoningContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const ReasoningContext = createContext<ReasoningContextValue | null>(null);

const useReasoningContext = () => {
  const context = useContext(ReasoningContext);
  if (!context) {
    throw new Error("Reasoning components must be used within ReasoningRoot.");
  }
  return context;
};

function ReasoningRoot({
  className,
  variant = "default",
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  defaultOpen = false,
  children,
  ...props
}: ReasoningRootProps) {
  const collapsibleRef = useRef<HTMLDivElement>(null);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const lockScroll = useScrollLock(collapsibleRef, ANIMATION_DURATION);

  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (!open) {
        lockScroll();
      }
      if (!isControlled) {
        setUncontrolledOpen(open);
      }
      controlledOnOpenChange?.(open);
    },
    [lockScroll, isControlled, controlledOnOpenChange],
  );
  const contextValue = useMemo(
    () => ({ open: isOpen, setOpen: handleOpenChange }),
    [isOpen, handleOpenChange],
  );

  return (
    <div
      ref={collapsibleRef}
      data-slot="reasoning-root"
      data-variant={variant}
      data-state={isOpen ? "open" : "closed"}
      className={cn(
        styles.reasoningRoot,
        "aui-reasoning-root",
        styles[`variant${variant[0].toUpperCase()}${variant.slice(1)}`],
        className,
      )}
      style={
        {
          "--animation-duration": `${ANIMATION_DURATION}ms`,
        } as CSSProperties
      }
      {...props}
    >
      <ReasoningContext.Provider value={contextValue}>
        {children}
      </ReasoningContext.Provider>
    </div>
  );
}

function ReasoningFade({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="reasoning-fade"
      className={cn(styles.reasoningFade, "aui-reasoning-fade", className)}
      {...props}
    />
  );
}

function ReasoningTrigger({
  active,
  duration,
  className,
  type = "button",
  ...props
}: ComponentPropsWithoutRef<"button"> & {
  active?: boolean;
  duration?: number;
}) {
  const { open, setOpen } = useReasoningContext();
  const durationText = duration ? ` (${duration}s)` : "";

  return (
    <UnstyledButton
      data-slot="reasoning-trigger"
      className={cn(styles.reasoningTrigger, "aui-reasoning-trigger", className)}
      aria-expanded={open}
      type={type}
      onClick={(event) => {
        props.onClick?.(event);
        if (!event.defaultPrevented) {
          setOpen(!open);
        }
      }}
      {...props}
    >
      <BrainIcon
        data-slot="reasoning-trigger-icon"
        className={cn(styles.reasoningTriggerIcon, "aui-reasoning-trigger-icon")}
      />
      <span
        data-slot="reasoning-trigger-label"
        className={cn(
          styles.reasoningTriggerLabelWrapper,
          "aui-reasoning-trigger-label-wrapper",
        )}
      >
        <span>Reasoning{durationText}</span>
        {active ? (
          <span
            aria-hidden
            data-slot="reasoning-trigger-shimmer"
            className={cn(
              styles.reasoningTriggerShimmer,
              "aui-reasoning-trigger-shimmer",
            )}
          >
            Reasoning{durationText}
          </span>
        ) : null}
      </span>
      <ChevronDownIcon
        data-slot="reasoning-trigger-chevron"
        className={cn(
          styles.reasoningTriggerChevron,
          "aui-reasoning-trigger-chevron",
          open && styles.reasoningTriggerChevronOpen,
        )}
      />
    </UnstyledButton>
  );
}

function ReasoningContent({
  className,
  children,
  ...props
}: ComponentProps<"div">) {
  const { open } = useReasoningContext();
  return (
    <Collapse in={open} transitionDuration={ANIMATION_DURATION}>
      <div
        data-slot="reasoning-content"
        data-state={open ? "open" : "closed"}
        className={cn(
          styles.reasoningContent,
          "aui-reasoning-content",
          className,
        )}
        {...props}
      >
        {children}
        <ReasoningFade />
      </div>
    </Collapse>
  );
}

function ReasoningText({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="reasoning-text"
      className={cn(styles.reasoningText, "aui-reasoning-text", className)}
      {...props}
    />
  );
}

const ReasoningImpl: ReasoningMessagePartComponent = () => <MarkdownText />;

const ReasoningGroupImpl: ReasoningGroupComponent = ({
  children,
  startIndex,
  endIndex,
}) => {
  const isReasoningStreaming = useAssistantState(({ message }) => {
    if (message.status?.type !== "running") return false;
    const lastIndex = message.parts.length - 1;
    if (lastIndex < 0) return false;
    const lastType = message.parts[lastIndex]?.type;
    if (lastType !== "reasoning") return false;
    return lastIndex >= startIndex && lastIndex <= endIndex;
  });

  return (
    <ReasoningRoot defaultOpen={isReasoningStreaming}>
      <ReasoningTrigger active={isReasoningStreaming} />
      <ReasoningContent aria-busy={isReasoningStreaming}>
        <ReasoningText>{children}</ReasoningText>
      </ReasoningContent>
    </ReasoningRoot>
  );
};

const Reasoning = memo(
  ReasoningImpl,
) as unknown as ReasoningMessagePartComponent & {
  Root: typeof ReasoningRoot;
  Trigger: typeof ReasoningTrigger;
  Content: typeof ReasoningContent;
  Text: typeof ReasoningText;
  Fade: typeof ReasoningFade;
};

Reasoning.displayName = "Reasoning";
Reasoning.Root = ReasoningRoot;
Reasoning.Trigger = ReasoningTrigger;
Reasoning.Content = ReasoningContent;
Reasoning.Text = ReasoningText;
Reasoning.Fade = ReasoningFade;

const ReasoningGroup = memo(ReasoningGroupImpl);
ReasoningGroup.displayName = "ReasoningGroup";

export {
  Reasoning,
  ReasoningGroup,
  ReasoningRoot,
  ReasoningTrigger,
  ReasoningContent,
  ReasoningText,
  ReasoningFade,
};
