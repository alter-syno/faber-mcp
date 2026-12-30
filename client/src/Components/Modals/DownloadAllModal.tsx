"use client";

import { Download, Globe, HardDrive, Terminal } from "lucide-react";
import { InfoTooltip } from "@/Components/Common/InfoTooltip";
import { CopyButton } from "@/Components/Common/CopyButton";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { Dialog, DialogBody, DialogFooter, DialogHeader } from "@/Components/ui/dialog";
import { INSTALL_PS1, INSTALL_SH, type ToastNotice } from "@/Types/Catalog";

export function DownloadAllModal({
  open,
  onClose,
  webCount,
  totalCount,
  onDownloadWeb,
  onDownloadAll,
  onNotify,
}: {
  open: boolean;
  onClose: () => void;
  webCount: number;
  totalCount: number;
  onDownloadWeb: () => void;
  onDownloadAll: () => void;
  onNotify: (kind: ToastNotice["kind"], text: string) => void;
}) {
  return (
    <Dialog open={open} onClose={onClose} className="max-w-lg">
      <DialogHeader onClose={onClose}>
        <h2 className="text-base font-semibold tracking-tight">Download All Skills</h2>
        <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
          Pick a zip bundle or run the local installer.
        </p>
      </DialogHeader>

      <DialogBody className="divide-y divide-[var(--border)] p-0 space-y-0">
        <button
          type="button"
          onClick={onDownloadWeb}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--bg-surface)]/60 sm:px-6 cursor-pointer"
        >
          <div className="flex items-start gap-3">
            <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[var(--web-text)]" />
            <div>
              <p className="text-sm font-medium">{webCount} Web Skills (.zip)</p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                Ready for Claude Web &amp; Gemini Web slash commands.
              </p>
            </div>
          </div>
          <Download className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
        </button>

        <button
          type="button"
          onClick={onDownloadAll}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--bg-surface)]/60 sm:px-6 cursor-pointer"
        >
          <div className="flex items-start gap-3">
            <HardDrive className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-secondary)]" />
            <div>
              <p className="text-sm font-medium">All {totalCount} Skills (.zip)</p>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                Full archive including local DB, Docker, ports, and .env guides.
              </p>
            </div>
          </div>
          <Download className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
        </button>

        <div className="px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <Terminal className="h-4 w-4 shrink-0 text-[var(--text)]" />
            <p className="text-sm font-medium">Terminal Install</p>
            <Badge variant="web">Recommended</Badge>
            <InfoTooltip
              align="left"
              side="top"
              label="Why terminal install is recommended"
              text={`Automatically installs all ${totalCount.toLocaleString()} skills and selected MCP servers, safely merges configs without overwriting other servers, and supports one-command updates.`}
            />
          </div>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Supports all 14 local IDE &amp; CLI agents with safe config merging.
          </p>

          <div className="mt-3 divide-y divide-[var(--border)] border-t border-[var(--border)]">
            <div className="flex items-center justify-between gap-3 py-2.5">
              <div className="min-w-0">
                <span className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  Windows
                </span>
                <code className="block break-all text-xs text-[var(--text)]">{INSTALL_PS1}</code>
              </div>
              <CopyButton
                text={INSTALL_PS1}
                label="Copy"
                toastLabel="Copied Windows installer"
                onNotify={onNotify}
              />
            </div>

            <div className="flex items-center justify-between gap-3 py-2.5">
              <div className="min-w-0">
                <span className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  macOS / Linux
                </span>
                <code className="block break-all text-xs text-[var(--text)]">{INSTALL_SH}</code>
              </div>
              <CopyButton
                text={INSTALL_SH}
                label="Copy"
                toastLabel="Copied macOS/Linux installer"
                onNotify={onNotify}
              />
            </div>
          </div>
        </div>
      </DialogBody>

      <DialogFooter>
        <span className="text-[11px] text-[var(--text-muted)]">Zipped live in your browser</span>
        <Button variant="outline" size="sm" onClick={onClose}>
          Close
        </Button>
      </DialogFooter>
    </Dialog>
  );
}
