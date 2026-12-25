"use client";

import { CopyButton } from "@/Components/Common/CopyButton";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { Dialog, DialogBody, DialogFooter, DialogHeader } from "@/Components/ui/dialog";
import { INSTALL_PS1, INSTALL_SH, type ServerItem, type ToastNotice } from "@/Types/Catalog";

export function ServerDetailModal({
  server,
  onClose,
  onNotify,
}: {
  server: ServerItem | null;
  onClose: () => void;
  onNotify: (kind: ToastNotice["kind"], text: string) => void;
}) {
  return (
    <Dialog open={Boolean(server)} onClose={onClose} className="max-w-md">
      {server && (
        <>
          <DialogHeader onClose={onClose}>
            <div className="flex items-center gap-3">
              <img
                src={server.icon}
                alt={server.name}
                width={36}
                height={36}
                className="h-9 w-9 shrink-0 rounded-lg border border-[var(--border)]"
              />
              <div className="min-w-0">
                <h2 className="truncate text-base font-semibold">{server.name}</h2>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  v{server.version} · {server.category}
                </p>
              </div>
            </div>
          </DialogHeader>

          <DialogBody className="space-y-4">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {server.description || "Faber MCP server package."}
            </p>

            <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
              {server.mcpUrl && (
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <span className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                      Remote URL
                    </span>
                    <code className="block break-all text-xs text-[var(--text)]">
                      {server.mcpUrl}
                    </code>
                  </div>
                  <CopyButton
                    text={server.mcpUrl}
                    label="Copy"
                    toastLabel={`Copied ${server.name} URL`}
                    onNotify={onNotify}
                  />
                </div>
              )}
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
          </DialogBody>

          <DialogFooter>
            <Badge variant={server.scope === "web" ? "web" : "local"}>
              {server.scope === "web" ? "Web + Local" : "Local IDE / CLI"}
            </Badge>
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
          </DialogFooter>
        </>
      )}
    </Dialog>
  );
}
