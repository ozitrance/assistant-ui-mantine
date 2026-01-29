"use client";

import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { ActionIcon, Tooltip, type ActionIconProps, type TooltipProps } from "@mantine/core";
import { cn } from "@/lib/utils";
import styles from "./tooltip-icon-button.module.css";

export type TooltipIconButtonProps = ActionIconProps &
  ComponentPropsWithoutRef<"button"> & {
    tooltip: string;
    side?: TooltipProps["position"];
  };

export const TooltipIconButton = forwardRef<
  HTMLButtonElement,
  TooltipIconButtonProps
>(({ children, tooltip, side = "bottom", className, size = "sm", ...rest }, ref) => {
  const ariaLabel =
    (rest as { "aria-label"?: string })["aria-label"] ?? tooltip;

  return (
    <Tooltip label={tooltip} position={side} withArrow>
      <ActionIcon
        {...rest}
        ref={ref}
        size={size}
        aria-label={ariaLabel}
        className={cn(styles.iconButton, "aui-button-icon", className)}
      >
        {children}
        <span className={cn(styles.srOnly, "aui-sr-only")}>{tooltip}</span>
      </ActionIcon>
    </Tooltip>
  );
});

TooltipIconButton.displayName = "TooltipIconButton";
