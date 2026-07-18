"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import ModelSelectModal from "./ModelSelectModal";
import { ComboOption } from "@/shared/types";

type QuickRouteSwitcherProps = {
  activeProviders?: Array<{ provider: string; id?: string | number }>;
};

export default function QuickRouteSwitcher({ activeProviders = [] }: QuickRouteSwitcherProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [currentRoute, setCurrentRoute] = useState<string>("");
  const [keyId, setKeyId] = useState<string>("");
  const [saving, setSaving] = useState(false);

  // To allow reordering, we need the combo details
  const [combos, setCombos] = useState<ComboOption[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch initial data
  useEffect(() => {
    (async () => {
      try {
        const [keysRes, combosRes] = await Promise.all([fetch("/api/keys"), fetch("/api/combos")]);

        if (combosRes.ok) {
          const data = await combosRes.json();
          setCombos(data.combos || []);
        }

        if (keysRes.ok) {
          const data = await keysRes.json();
          const keys = data.keys || data.apiKeys || [];
          if (keys.length > 0) {
            setKeyId(keys[0].id);
            setCurrentRoute(keys[0].defaultRoute || "");
          }
        }
      } catch {
        // silently ignore
      }
    })();
  }, []);

  const handleSelectRoute = useCallback(
    async (model: unknown) => {
      const value =
        typeof model === "string"
          ? model
          : typeof model === "object" && model !== null
            ? (model as any).value || (model as any).id || (model as any).name || ""
            : "";
      if (value === currentRoute || !keyId) {
        setModalOpen(false);
        return;
      }

      setSaving(true);
      try {
        const res = await fetch(`/api/keys/${keyId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ defaultRoute: value }),
        });
        if (res.ok) setCurrentRoute(value);
      } finally {
        setSaving(false);
        setModalOpen(false);
      }
    },
    [keyId, currentRoute]
  );

  const activeCombo = combos.find((c) => c.name === currentRoute);

  const handleReorder = async (comboId: string, oldIndex: number, newIndex: number) => {
    if (!activeCombo || !activeCombo.models) return;
    const newModels = [...activeCombo.models];
    const [moved] = newModels.splice(oldIndex, 1);
    newModels.splice(newIndex, 0, moved);

    // Optimistic update
    setCombos((prev) => prev.map((c) => (c.id === comboId ? { ...c, models: newModels } : c)));

    try {
      await fetch(`/api/combos/${comboId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ models: newModels }),
      });
    } catch (e) {
      console.error("Reorder failed", e);
      // Revert optimization would go here
    }
  };

  if (!keyId) return null;

  const displayLabel = currentRoute ? currentRoute.replace(/.*\//, "") : "No route";

  return (
    <div className="relative flex items-center" ref={containerRef}>
      <div className="flex items-stretch rounded-lg border border-black/10 dark:border-white/10 bg-bg-subtle text-xs">
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          disabled={saving}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-text-muted hover:text-text-main hover:bg-black/[0.04] dark:hover:bg-white/[0.04] transition-colors rounded-l-lg border-r border-black/5 dark:border-white/5"
          title={`Default route: ${currentRoute || "none"}`}
        >
          <span className="material-symbols-outlined text-[16px]">map</span>
          <span className="truncate max-w-[120px] font-medium">
            {saving ? "Saving…" : displayLabel}
          </span>
        </button>

        {activeCombo && (
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center px-1.5 py-1.5 text-text-muted hover:text-text-main hover:bg-black/[0.04] dark:hover:bg-white/[0.04] transition-colors rounded-r-lg"
            title="Reorder combo models"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_drop_down</span>
          </button>
        )}
      </div>

      {dropdownOpen && activeCombo && activeCombo.models && (
        <div className="absolute top-full right-0 mt-2 w-72 bg-surface border border-border rounded-xl shadow-xl z-50 overflow-hidden flex flex-col">
          <div className="px-3 py-2 border-b border-border bg-bg-subtle flex items-center justify-between">
            <span className="text-xs font-semibold text-text-main">{activeCombo.name}</span>
            <span className="text-[10px] text-text-muted px-1.5 py-0.5 rounded-full bg-black/5 dark:bg-white/5 uppercase tracking-wider">
              {activeCombo.strategy}
            </span>
          </div>
          <div className="flex flex-col p-1 max-h-[300px] overflow-y-auto">
            {activeCombo.models.map((m: any, idx: number) => {
              const modelName = typeof m === "string" ? m : m.model || m.combo || "Unknown";
              return (
                <div
                  key={idx}
                  className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-bg-subtle group"
                >
                  <span className="text-xs text-text-muted w-4 font-mono">{idx + 1}</span>
                  <span className="text-xs text-text-main truncate flex-1" title={modelName}>
                    {modelName.replace(/.*\//, "")}
                  </span>
                  <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleReorder(activeCombo.id!, idx, idx - 1)}
                      disabled={idx === 0}
                      className="p-0.5 text-text-muted hover:text-text-main disabled:opacity-30"
                    >
                      <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
                    </button>
                    <button
                      onClick={() => handleReorder(activeCombo.id!, idx, idx + 1)}
                      disabled={idx === activeCombo.models!.length - 1}
                      className="p-0.5 text-text-muted hover:text-text-main disabled:opacity-30"
                    >
                      <span className="material-symbols-outlined text-[16px]">arrow_downward</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <ModelSelectModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSelect={handleSelectRoute}
        selectedModel={currentRoute}
        title="Switch Default Route"
        showCombos={true}
        activeProviders={activeProviders}
      />
    </div>
  );
}
