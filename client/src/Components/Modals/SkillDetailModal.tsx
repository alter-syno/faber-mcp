"use client";

import { Download, Laptop, Loader2 } from "lucide-react";
import { CopyButton } from "@/Components/Common/CopyButton";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { Dialog, DialogBody, DialogFooter, DialogHeader } from "@/Components/ui/dialog";
import {
  INSTALL_PS1,
  INSTALL_SH,
  type GuidePlatform,
  type SkillItem,
  type ToastNotice,
} from "@/Types/Catalog";

export function SkillDetailModal({
  skill,
  onClose,
  guideTab,
  onGuideTabChange,
  zipBusy,
  elapsedSec,
  onDownloadSkill,
  onNotify,
}: {
  skill: SkillItem | null;
  onClose: () => void;
  guideTab: GuidePlatform;
  onGuideTabChange: (tab: GuidePlatform) => void;
  zipBusy: boolean;
  elapsedSec: number;
  onDownloadSkill: (skill: SkillItem) => void;
  onNotify: (kind: ToastNotice["kind"], text: string) => void;
}) {
  return (
    <Dialog open={Boolean(skill)} onClose={onClose} className="max-w-lg">
      {skill && (
        <>
          <DialogHeader onClose={onClose}>
            <div className="flex items-center gap-3">
              <img
                src={skill.icon}
                alt={skill.name}
                width={36}
                height={36}
                className="h-9 w-9 shrink-0 rounded-lg border border-[var(--border)]"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate font-mono text-base font-semibold">/{skill.name}</h2>
                  <Badge variant={skill.scope === "web" ? "web" : "local"}>
                    {skill.scope === "web" ? "Web + Local" : "Local IDE / CLI"}
                  </Badge>
                </div>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">{skill.category}</p>
              </div>
            </div>
          </DialogHeader>

          <DialogBody className="space-y-4">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {skill.description}
            </p>

            {skill.scope === "web" && (
              <div className="flex flex-wrap items-center gap-2">
                <Button disabled={zipBusy} onClick={() => onDownloadSkill(skill)}>
                  {zipBusy ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Download className="h-3.5 w-3.5" />
                  )}
                  {zipBusy ? `Processing (${elapsedSec}s)` : "Zip & Download"}
                </Button>
                {skill.mcpUrl && (
                  <CopyButton
                    text={skill.mcpUrl}
                    label="Copy isolated /mcp"
                    toastLabel={`Copied ${skill.name} URL`}
                    onNotify={onNotify}
                    variant="outline"
                  />
                )}
              </div>
            )}

            {skill.tools.length > 0 && (
              <div className="border-t border-[var(--border)] pt-4">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  Scoped MCP tools
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {skill.tools.map((t) => (
                    <code
                      key={t}
                      className="rounded bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                    >
                      {t}
                    </code>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-[var(--border)] pt-4">
              {skill.scope === "local" ? (
                <div className="space-y-2 text-xs text-[var(--text-secondary)]">
                  <div className="inline-flex items-center gap-1.5 font-medium text-[var(--text)]">
                    <Laptop className="h-3.5 w-3.5" />
                    <span>Local Agent (IDE &amp; CLI Only)</span>
                  </div>
                  <div className="divide-y divide-[var(--border)]">
                    <div className="flex items-center justify-between gap-3 py-2">
                      <code className="break-all text-[11px]">Windows: {INSTALL_PS1}</code>
                      <CopyButton
                        text={INSTALL_PS1}
                        label="Copy"
                        toastLabel="Copied Windows installer"
                        onNotify={onNotify}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3 py-2">
                      <code className="break-all text-[11px]">macOS/Linux: {INSTALL_SH}</code>
                      <CopyButton
                        text={INSTALL_SH}
                        label="Copy"
                        toastLabel="Copied macOS/Linux installer"
                        onNotify={onNotify}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-nowrap items-center gap-4 overflow-x-auto whitespace-nowrap scrollbar-none border-b border-[var(--border)]">
                    {(
                      [
                        ["claude", "Claude Web"],
                        ["chatgpt", "ChatGPT Web"],
                        ["gemini", "Gemini Web"],
                        ["local", "Local (IDE & CLI)"],
                      ] as [GuidePlatform, string][]
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => onGuideTabChange(key)}
                        className={`shrink-0 border-b-2 pb-2 text-xs font-medium transition-colors cursor-pointer ${
                          guideTab === key
                            ? "border-[var(--accent)] text-[var(--text)]"
                            : "border-transparent text-[var(--text-muted)] hover:text-[var(--text)]"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <div className="pt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {guideTab === "claude" && (
                      <p>
                        Download the zip above, then upload under{" "}
                        <strong>claude.ai/plugins → Skills → Add</strong> for literal{" "}
                        <code>/{skill.name}</code>. Or paste <code>{skill.mcpUrl}</code> under{" "}
                        <strong>Connectors</strong>.
                      </p>
                    )}
                    {guideTab === "chatgpt" && (
                      <p>
                        Open <strong>chatgpt.com/plugins → Add custom MCP server</strong> and paste{" "}
                        <code>{skill.mcpUrl}</code>.
                      </p>
                    )}
                    {guideTab === "gemini" && (
                      <p>
                        Open <strong>gemini.google.com/customize/connectors</strong>. Upload the zip
                        under <strong>Skills</strong>, or paste <code>{skill.mcpUrl}</code> under{" "}
                        <strong>Connectors</strong>.
                      </p>
                    )}
                    {guideTab === "local" && (
                      <div className="divide-y divide-[var(--border)]">
                        <div className="flex items-center justify-between gap-3 py-2">
                          <code className="break-all text-[11px]">Windows: {INSTALL_PS1}</code>
                          <CopyButton
                            text={INSTALL_PS1}
                            label="Copy"
                            toastLabel="Copied Windows installer"
                            onNotify={onNotify}
                          />
                        </div>
                        <div className="flex items-center justify-between gap-3 py-2">
                          <code className="break-all text-[11px]">macOS/Linux: {INSTALL_SH}</code>
                          <CopyButton
                            text={INSTALL_SH}
                            label="Copy"
                            toastLabel="Copied macOS/Linux installer"
                            onNotify={onNotify}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </DialogBody>

          <DialogFooter>
            <span className="text-[11px] text-[var(--text-muted)]">
              {skill.hasMcpServer ? "Includes local MCP server" : "Skill prompt guide"}
            </span>
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
          </DialogFooter>
        </>
      )}
    </Dialog>
  );
}
