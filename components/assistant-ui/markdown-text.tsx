"use client";

//@ts-ignore
import "@assistant-ui/react-markdown/styles/dot.css";

import {
  type CodeHeaderProps,
  MarkdownTextPrimitive,
  unstable_memoizeMarkdownComponents as memoizeMarkdownComponents,
  useIsMarkdownCodeBlock,
} from "@assistant-ui/react-markdown";
import remarkGfm from "remark-gfm";
import { type FC, memo, useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";

import { TooltipIconButton } from "@/components/assistant-ui/tooltip-icon-button";
import { cn } from "@/lib/utils";
import { MermaidDiagram } from "./mermaid-diagram";
import styles from "./markdown-text.module.css";

const MarkdownTextImpl = () => {
  return (
    <MarkdownTextPrimitive
      remarkPlugins={[remarkGfm]}
      className={cn(styles.markdownRoot, "aui-md")}
      components={defaultComponents}
      componentsByLanguage={{
        mermaid: {
          SyntaxHighlighter: MermaidDiagram
        },
      }}

    />
  );
};

export const MarkdownText = memo(MarkdownTextImpl);

const CodeHeader: FC<CodeHeaderProps> = ({ language, code }) => {
  const { isCopied, copyToClipboard } = useCopyToClipboard();
  const onCopy = () => {
    if (!code || isCopied) return;
    copyToClipboard(code);
  };

  return (
    <div className={cn(styles.codeHeader, "aui-code-header-root")}>
      <span className={cn(styles.codeHeaderLanguage, "aui-code-header-language")}>
        {language}
      </span>
      <TooltipIconButton tooltip="Copy" onClick={onCopy} variant="subtle" size="sm">
        {!isCopied && <CopyIcon size={16} />}
        {isCopied && <CheckIcon size={16} />}
      </TooltipIconButton>
    </div>
  );
};

const useCopyToClipboard = ({
  copiedDuration = 3000,
}: {
  copiedDuration?: number;
} = {}) => {
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const copyToClipboard = (value: string) => {
    if (!value) return;

    navigator.clipboard.writeText(value).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), copiedDuration);
    });
  };

  return { isCopied, copyToClipboard };
};

const stripRef = <P extends { ref?: unknown }>(props: P): Omit<P, "ref"> => {
  const { ref: _ref, ...rest } = props;
  return rest;
};

const defaultComponents = memoizeMarkdownComponents({
  h1: ({ className, ...props }) => (
    <h1
      className={cn(
        styles.mdH1,
        "aui-md-h1",
        className,
      )}
      {...stripRef(props)}
    />
  ),
  h2: ({ className, ...props }) => (
    <h2
      className={cn(
        styles.mdH2,
        "aui-md-h2",
        className,
      )}
      {...stripRef(props)}
    />
  ),
  h3: ({ className, ...props }) => (
    <h3
      className={cn(
        styles.mdH3,
        "aui-md-h3",
        className,
      )}
      {...stripRef(props)}
    />
  ),
  h4: ({ className, ...props }) => (
    <h4
      className={cn(
        styles.mdH4,
        "aui-md-h4",
        className,
      )}
      {...stripRef(props)}
    />
  ),
  h5: ({ className, ...props }) => (
    <h5
      className={cn(
        styles.mdH5,
        "aui-md-h5",
        className,
      )}
      {...stripRef(props)}
    />
  ),
  h6: ({ className, ...props }) => (
    <h6
      className={cn(
        styles.mdH6,
        "aui-md-h6",
        className,
      )}
      {...stripRef(props)}
    />
  ),
  p: ({ className, ...props }) => (
    <p
      className={cn(
        styles.mdP,
        "aui-md-p",
        className,
      )}
      {...stripRef(props)}
    />
  ),
  a: ({ className, ...props }) => (
    <a
      className={cn(
        styles.mdA,
        "aui-md-a",
        className,
      )}
      {...stripRef(props)}
    />
  ),
  blockquote: ({ className, ...props }) => (
    <blockquote
      className={cn(styles.mdBlockquote, "aui-md-blockquote", className)}
      {...stripRef(props)}
    />
  ),
  ul: ({ className, ...props }) => (
    <ul
      className={cn(styles.mdUl, "aui-md-ul", className)}
      {...stripRef(props)}
    />
  ),
  ol: ({ className, ...props }) => (
    <ol
      className={cn(styles.mdOl, "aui-md-ol", className)}
      {...stripRef(props)}
    />
  ),
  hr: ({ className, ...props }) => (
    <hr className={cn(styles.mdHr, "aui-md-hr", className)} {...stripRef(props)} />
  ),
  table: ({ className, ...props }) => (
    <table
      className={cn(
        styles.mdTable,
        "aui-md-table",
        className,
      )}
      {...stripRef(props)}
    />
  ),
  th: ({ className, ...props }) => (
    <th
      className={cn(
        styles.mdTh,
        "aui-md-th",
        className,
      )}
      {...stripRef(props)}
    />
  ),
  td: ({ className, ...props }) => (
    <td
      className={cn(
        styles.mdTd,
        "aui-md-td",
        className,
      )}
      {...stripRef(props)}
    />
  ),
  tr: ({ className, ...props }) => (
    <tr
      className={cn(
        styles.mdTr,
        "aui-md-tr",
        className,
      )}
      {...stripRef(props)}
    />
  ),
  sup: ({ className, ...props }) => (
    <sup
      className={cn(styles.mdSup, "aui-md-sup", className)}
      {...stripRef(props)}
    />
  ),
  pre: ({ className, ...props }) => (
    <pre
      className={cn(
        styles.mdPre,
        "aui-md-pre",
        className,
      )}
      {...stripRef(props)}
    />
  ),
  code: function Code({ className, ...props }) {
    const isCodeBlock = useIsMarkdownCodeBlock();
    return (
      <code
        className={cn(
          !isCodeBlock && styles.mdInlineCode,
          !isCodeBlock && "aui-md-inline-code",
          className,
        )}
        {...stripRef(props)}
      />
    );
  },
  CodeHeader,
});
