"use client";

import {
    ElementProps,
    Badge as MantineBadge,
    type BadgeProps as MantineBadgeProps,
    type PolymorphicComponentProps,
} from "@mantine/core";
import type { ElementType } from "react";
import { cn } from "@/lib/utils";
import styles from "./badge.module.css";

export type BadgeVariant =
    | "outline"
    | "secondary"
    | "muted"
    | "ghost"
    | "info"
    | "warning"
    | "success"
    | "destructive";

export type BadgeSize = "sm" | "default" | "lg";

type BadgeBaseProps = Omit<MantineBadgeProps, "size" | "variant"> & {
    variant?: BadgeVariant;
    size?: BadgeSize;
};

export type BadgeProps<C extends ElementType = "a"> =
    PolymorphicComponentProps<C, BadgeBaseProps>;

export interface MyBadgeProps extends BadgeProps,
    ElementProps<'a', keyof BadgeProps> { }

const badgeVariants: Record<BadgeVariant, string> = {
    outline: styles.variantOutline,
    secondary: styles.variantSecondary,
    muted: styles.variantMuted,
    ghost: styles.variantGhost,
    info: styles.variantInfo,
    warning: styles.variantWarning,
    success: styles.variantSuccess,
    destructive: styles.variantDestructive,
};

const badgeSizes: Record<BadgeSize, string> = {
    sm: styles.sizeSm,
    default: styles.sizeDefault,
    lg: styles.sizeLg,
};

function Badge({
    className,
    variant = "outline",
    size = "default",
    ...props
}: MyBadgeProps) {
    return (
        <MantineBadge
            unstyled
            data-slot="badge"
            data-variant={variant}
            data-size={size}
            className={cn(
                styles.badge,
                badgeVariants[variant],
                badgeSizes[size],
                className,
            )}
            {...props}
        />
    );
}

export { Badge, badgeVariants };
