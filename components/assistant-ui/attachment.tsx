"use client";

import {
  PropsWithChildren,
  useEffect,
  useState,
  type FC,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  cloneElement,
  isValidElement,
} from "react";
import { XIcon, PlusIcon, FileText } from "lucide-react";
import {
  AttachmentPrimitive,
  ComposerPrimitive,
  MessagePrimitive,
  useAssistantState,
  useAssistantApi,
} from "@assistant-ui/react";
import { useShallow } from "zustand/shallow";
import { Avatar, Box, Modal, Tooltip } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { TooltipIconButton } from "@/components/assistant-ui/tooltip-icon-button";
import { cn } from "@/lib/utils";
import styles from "./attachment.module.css";

const useFileSrc = (file: File | undefined) => {
  const [src, setSrc] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!file) {
      setSrc(undefined);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setSrc(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  return src;
};

const useAttachmentSrc = () => {
  const { file, src } = useAssistantState(
    useShallow(({ attachment }): { file?: File; src?: string } => {
      if (attachment.type !== "image") return {};
      if (attachment.file) return { file: attachment.file };
      const src = attachment.content?.filter((c) => c.type === "image")[0]
        ?.image;
      if (!src) return {};
      return { src };
    }),
  );

  return useFileSrc(file) ?? src;
};

type AttachmentPreviewProps = {
  src: string;
};

const AttachmentPreview: FC<AttachmentPreviewProps> = ({ src }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  return (
    <img
      src={src}
      alt="Image Preview"
      className={cn(
        styles.previewImage,
        isLoaded ? styles.previewImageLoaded : styles.previewImageLoading,
        isLoaded
          ? "aui-attachment-preview-image-loaded"
          : "aui-attachment-preview-image-loading",
      )}
      onLoad={() => setIsLoaded(true)}
    />
  );
};

const AttachmentPreviewDialog: FC<PropsWithChildren> = ({ children }) => {
  const src = useAttachmentSrc();
  const [opened, { open, close }] = useDisclosure(false);

  if (!src) return children;

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  };

  type TriggerProps = {
    onClick?: (event: MouseEvent) => void;
    onKeyDown?: (event: KeyboardEvent) => void;
    className?: string;
    role?: string;
    tabIndex?: number;
  };

  const element = isValidElement(children)
    ? (children as ReactElement<TriggerProps>)
    : null;

  const trigger =
    element &&
    cloneElement(element, {
      onClick: (event: MouseEvent) => {
        element.props?.onClick?.(event);
        if (!event.defaultPrevented) {
          open();
        }
      },
      onKeyDown: (event: KeyboardEvent) => {
        element.props?.onKeyDown?.(event);
        handleKeyDown(event);
      },
      className: cn(
        styles.previewTrigger,
        "aui-attachment-preview-trigger",
        element.props?.className,
      ),
      role: "button",
      tabIndex: 0,
    });

  return (
    <>
      {trigger ?? (
        <Box
          className={cn(styles.previewTrigger, "aui-attachment-preview-trigger")}
          onClick={open}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={0}
        >
          {children}
        </Box>
      )}
      <Modal
        opened={opened}
        onClose={close}
        size="xl"
        centered
        withCloseButton
        classNames={{
          content: cn(
            styles.previewModalContent,
            "aui-attachment-preview-dialog-content",
          ),
          header: cn(
            styles.previewModalHeader,
            "aui-attachment-preview-dialog-header",
          ),
        }}
        title={<span className={cn(styles.srOnly, "aui-sr-only")}>Image Attachment Preview</span>}
      >
        <div className={cn(styles.previewBody, "aui-attachment-preview")}>
          <AttachmentPreview src={src} />
        </div>
      </Modal>
    </>
  );
};

const AttachmentThumb: FC = () => {
  const isImage = useAssistantState(
    ({ attachment }) => attachment.type === "image",
  );
  const src = useAttachmentSrc();

  return (
    <Avatar
      src={src}
      alt="Attachment preview"
      radius={0}
      size="100%"
      className={cn(styles.attachmentAvatar, "aui-attachment-tile-avatar")}
      classNames={{
        image: cn(styles.attachmentImage, "aui-attachment-tile-image"),
        placeholder: cn(styles.attachmentPlaceholder, "aui-attachment-tile-placeholder"),
      }}
    >
      <FileText className={cn(styles.attachmentFallbackIcon, "aui-attachment-tile-fallback-icon")} />
    </Avatar>
  );
};

const AttachmentUI: FC = () => {
  const api = useAssistantApi();
  const isComposer = api.attachment.source === "composer";

  const isImage = useAssistantState(
    ({ attachment }) => attachment.type === "image",
  );
  const typeLabel = useAssistantState(({ attachment }) => {
    const type = attachment.type;
    switch (type) {
      case "image":
        return "Image";
      case "document":
        return "Document";
      case "file":
        return "File";
      default:
        const _exhaustiveCheck: never = type;
        throw new Error(`Unknown attachment type: ${_exhaustiveCheck}`);
    }
  });

  return (
    <Tooltip label={<AttachmentPrimitive.Name />} position="top" withArrow>
      <AttachmentPrimitive.Root
        className={cn(
          styles.attachmentRoot,
          "aui-attachment-root",
          isImage && styles.attachmentRootComposer,
          isImage && "aui-attachment-root-composer",
        )}
      >
        <AttachmentPreviewDialog>
          <div
            className={cn(
              styles.attachmentTile,
              "aui-attachment-tile",
              isComposer && styles.attachmentTileComposer,
              isComposer && "aui-attachment-tile-composer",
            )}
            role="button"
            id="attachment-tile"
            aria-label={`${typeLabel} attachment`}
          >
            <AttachmentThumb />
          </div>
        </AttachmentPreviewDialog>
        {isComposer && <AttachmentRemove />}
      </AttachmentPrimitive.Root>
    </Tooltip>
  );
};

const AttachmentRemove: FC = () => {
  return (
    <AttachmentPrimitive.Remove asChild>
      <TooltipIconButton
        tooltip="Remove file"
        className={cn(
          styles.attachmentRemove,
          "aui-attachment-tile-remove",
        )}
        side="top"
        size={16}
        radius="xl"
      >
        <XIcon className={cn(styles.attachmentRemoveIcon, "aui-attachment-remove-icon")} />
      </TooltipIconButton>
    </AttachmentPrimitive.Remove>
  );
};

export const UserMessageAttachments: FC = () => {
  return (
    <div
      className={cn(
        styles.userMessageAttachments,
        "aui-user-message-attachments-end",
      )}
    >
      <MessagePrimitive.Attachments components={{ Attachment: AttachmentUI }} />
    </div>
  );
};

export const ComposerAttachments: FC = () => {
  return (
    <div className={cn(styles.composerAttachments, "aui-composer-attachments")}>
      <ComposerPrimitive.Attachments
        components={{ Attachment: AttachmentUI }}
      />
    </div>
  );
};

export const ComposerAddAttachment: FC = () => {
  return (
    <ComposerPrimitive.AddAttachment asChild>
      <TooltipIconButton
        tooltip="Add Attachment"
        side="bottom"
        variant="subtle"
        size="md"
        className={cn(
          styles.composerAddAttachment,
          "aui-composer-add-attachment",
        )}
        aria-label="Add Attachment"
      >
        <PlusIcon className={cn(styles.composerAddAttachmentIcon, "aui-attachment-add-icon")} />
      </TooltipIconButton>
    </ComposerPrimitive.AddAttachment>
  );
};
