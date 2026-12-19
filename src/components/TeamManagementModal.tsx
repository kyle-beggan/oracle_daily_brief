"use client";

import { useEffect, useState, useCallback } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { toast } from "sonner";
import {
  X,
  Users,
  Building2,
  Plus,
  Trash2,
  Pencil,
  Check,
  Search,
  ArrowRightLeft,
  MapPin,
  Loader2,
} from "lucide-react";
import { buildSalesPlaysFromBriefTerritory } from "@/lib/salesPlays";
import { getPrimeContractsForTerritory, PrimeContractItem } from "@/lib/primeContracts";

interface ManagedUser {
  id: string;
  name: string;
  home_address?: string | null;
}

interface ManagedTerritory {
  id: string;
  name: string;
  logo?: string | null;
  mission?: string | null;
  tech_priorities?: string[] | null;
  prime_contractors?: string[] | null;
  leadership?: Record<string, unknown> | null;
  locations?: Array<{ name: string; address: string; map_url: string }> | null;
  user_id?: string | null;
}

interface TeamManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  supabase: SupabaseClient;
  isLightMode: boolean;
  primeContractsCache?: Record<string, Record<string, PrimeContractItem[]>>;
  onDataChanged: () => Promise<void>;
}

function makeInlineBadgeDataUrl(territoryName: string): string {
  const acronymMatch = territoryName.match(/\(([^)]+)\)/);
  const abbr = acronymMatch
    ? acronymMatch[1].trim().slice(0, 6).toUpperCase()
    : territoryName
        .split(/\s+/)
        .filter((w) => w.length > 2 && !/^(the|and|for|of)$/i.test(w))
        .map((w) => w[0])
        .join("")
        .slice(0, 5)
        .toUpperCase() || "ACCT";
  const fontSize = abbr.length >= 5 ? 36 : abbr.length === 4 ? 44 : 52;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0C3559"/><stop offset="100%" stop-color="#09192B"/></linearGradient></defs><circle cx="100" cy="100" r="94" fill="url(#g)" stroke="#38BDF8" stroke-width="6"/><circle cx="100" cy="100" r="82" fill="none" stroke="#38BDF8" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="4 4"/><text x="100" y="102" text-anchor="middle" dominant-baseline="central" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="${fontSize}" fill="#FFFFFF" letter-spacing="1.5">${abbr}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function TeamManagementModal({
  isOpen,
  onClose,
  supabase,
  isLightMode,
  primeContractsCache,
  onDataChanged,
}: TeamManagementModalProps) {
  const [activeTab, setActiveTab] = useState<"territories" | "reps">("territories");
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [territories, setTerritories] = useState<ManagedTerritory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [busyKey, setBusyKey] = useState<string | null>(null);

  // Territory filters
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRepId, setFilterRepId] = useState<string>("all");

  // Add Territory form
  const [showAddTerritory, setShowAddTerritory] = useState(false);
  const [newTerritoryName, setNewTerritoryName] = useState("");
  const [newTerritoryRepId, setNewTerritoryRepId] = useState("");
  const [newTerritoryMission, setNewTerritoryMission] = useState("");
  const [newTerritoryLogo, setNewTerritoryLogo] = useState("");
  const [newTerritoryPriorities, setNewTerritoryPriorities] = useState("");
  const [newTerritoryPrimes, setNewTerritoryPrimes] = useState("");

  // Edit Territory inline state
  const [editingTerritoryId, setEditingTerritoryId] = useState<string | null>(null);
  const [editTerritoryName, setEditTerritoryName] = useState("");
  const [editTerritoryMission, setEditTerritoryMission] = useState("");
  const [editTerritoryLogo, setEditTerritoryLogo] = useState("");
  const [confirmDeleteTerritoryId, setConfirmDeleteTerritoryId] = useState<string | null>(null);

  // Add Rep form
  const [showAddRep, setShowAddRep] = useState(false);
  const [newRepName, setNewRepName] = useState("");
  const [newRepAddress, setNewRepAddress] = useState("Washington, DC");

  // Edit Rep inline state
  const [editingRepId, setEditingRepId] = useState<string | null>(null);
  const [editRepName, setEditRepName] = useState("");
  const [editRepAddress, setEditRepAddress] = useState("");
  const [confirmDeleteRepId, setConfirmDeleteRepId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    async function fetchRecords() {
      try {
        const [usersRes, territoriesRes] = await Promise.all([
          supabase.from("oracle_users").select("id, name, home_address").order("name"),
          supabase.from("oracle_territories").select("*").order("name"),
        ]);
        if (cancelled) return;
        if (usersRes.error) throw usersRes.error;
        if (territoriesRes.error) throw territoriesRes.error;
        setUsers((usersRes.data || []) as ManagedUser[]);
        setTerritories((territoriesRes.data || []) as ManagedTerritory[]);
      } catch (err) {
        if (!cancelled) {
          console.error("Failed to load team management data:", err);
          toast.error("Could not load team and territory records.");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchRecords();
    return () => {
      cancelled = true;
    };
  }, [isOpen, supabase]);

  const buildBriefTerritoryPayload = useCallback(
    (t: ManagedTerritory) => {
      const primes = Array.isArray(t.prime_contractors) ? t.prime_contractors : [];
      const territoryPrimeContracts: Record<string, PrimeContractItem[]> = {};
      for (const primeName of primes) {
        territoryPrimeContracts[primeName] = getPrimeContractsForTerritory(
          t.name,
          primeName,
          undefined,
          primeContractsCache
        );
      }

      return {
        name: t.name,
        logo: t.logo || makeInlineBadgeDataUrl(t.name),
        news: [],
        sales_plays: buildSalesPlaysFromBriefTerritory(t.name, []),
        acquisition_forecast: [],
        mission: t.mission || "",
        tech_priorities: Array.isArray(t.tech_priorities) ? t.tech_priorities : [],
        prime_contractors: primes,
        prime_contracts: territoryPrimeContracts,
        leadership: t.leadership || {},
        locations: Array.isArray(t.locations) ? t.locations : [],
      };
    },
    [primeContractsCache]
  );

  // Sync a territory move/add/delete into the latest oracle_daily_briefs rows so the live UI reflects changes immediately
  const syncBriefsForTerritoryMove = async (
    territory: ManagedTerritory,
    fromUserId: string | null | undefined,
    toUserId: string | null | undefined
  ) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let movedEntry: any = null;

    // 1. Remove from previous owner's latest brief (preserving its full news/forecast/sales_plays payload!)
    if (fromUserId) {
      const { data: oldBriefs } = await supabase
        .from("oracle_daily_briefs")
        .select("id, territories")
        .eq("user_id", fromUserId)
        .order("date", { ascending: false })
        .limit(1);

      const oldBrief = oldBriefs?.[0];
      if (oldBrief && Array.isArray(oldBrief.territories)) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const remaining = oldBrief.territories.filter((item: any) => {
          if (item?.name === territory.name) {
            movedEntry = item;
            return false;
          }
          return true;
        });
        await supabase
          .from("oracle_daily_briefs")
          .update({ territories: remaining })
          .eq("id", oldBrief.id);
      }
    }

    // 2. Add to new owner's latest brief (or create a brief shell if they don't have one yet)
    if (toUserId) {
      const entryToInsert = movedEntry || buildBriefTerritoryPayload(territory);

      const { data: newBriefs } = await supabase
        .from("oracle_daily_briefs")
        .select("id, territories")
        .eq("user_id", toUserId)
        .order("date", { ascending: false })
        .limit(1);

      const targetBrief = newBriefs?.[0];
      if (targetBrief) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const existingList: any[] = Array.isArray(targetBrief.territories)
          ? targetBrief.territories
          : [];
        const withoutDup = existingList.filter(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (item: any) => item?.name !== territory.name
        );
        await supabase
          .from("oracle_daily_briefs")
          .update({ territories: [...withoutDup, entryToInsert] })
          .eq("id", targetBrief.id);
      } else {
        const { data: anyLatestBrief } = await supabase
          .from("oracle_daily_briefs")
          .select("weather, commute")
          .order("date", { ascending: false })
          .limit(1);
        const rep = users.find((u) => u.id === toUserId);
        const firstName = rep?.name?.split(" ")[0] || "Team";
        await supabase.from("oracle_daily_briefs").insert({
          user_id: toUserId,
          date: new Date().toISOString(),
          weather: anyLatestBrief?.[0]?.weather || "Weather refreshes on the next daily pipeline run.",
          commute: anyLatestBrief?.[0]?.commute || "Commute refreshes on the next daily pipeline run.",
          territories: [entryToInsert],
          podcast_script: `Good morning, ${firstName}. Your territories have been updated. Your full AI-narrated morning podcast will refresh on the next daily pipeline run.`,
        });
      }
    }
  };

  const handleReassignTerritory = async (territory: ManagedTerritory, nextUserIdRaw: string) => {
    const nextUserId = nextUserIdRaw === "" ? null : nextUserIdRaw;
    const prevUserId = territory.user_id || null;
    if (nextUserId === prevUserId) return;

    setBusyKey(`move-${territory.id}`);
    try {
      const { error } = await supabase
        .from("oracle_territories")
        .update({ user_id: nextUserId })
        .eq("id", territory.id);
      if (error) throw error;

      await syncBriefsForTerritoryMove(territory, prevUserId, nextUserId);

      setTerritories((prev) =>
        prev.map((t) => (t.id === territory.id ? { ...t, user_id: nextUserId } : t))
      );

      const newOwnerName = nextUserId
        ? users.find((u) => u.id === nextUserId)?.name || "selected AE"
        : "Unassigned";
      toast.success(`Moved "${territory.name}" to ${newOwnerName}.`);
      await onDataChanged();
    } catch (err) {
      console.error("Failed to reassign territory:", err);
      toast.error("Failed to reassign territory.");
    } finally {
      setBusyKey(null);
    }
  };

  const handleAddTerritory = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = newTerritoryName.trim();
    if (!trimmedName) return;

    setBusyKey("add-territory");
    try {
      const assignedUserId = newTerritoryRepId || null;
      const logoUrl = newTerritoryLogo.trim() || makeInlineBadgeDataUrl(trimmedName);
      const priorities = newTerritoryPriorities
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const primes = newTerritoryPrimes
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const insertPayload = {
        name: trimmedName,
        user_id: assignedUserId,
        logo: logoUrl,
        mission: newTerritoryMission.trim() || "",
        html: "",
        tech_priorities: priorities,
        prime_contractors: primes,
        leadership: {},
        locations: [],
      };

      const { data: inserted, error } = await supabase
        .from("oracle_territories")
        .insert(insertPayload)
        .select("*")
        .single();

      if (error) throw error;

      const createdTerritory = inserted as ManagedTerritory;
      if (assignedUserId) {
        await syncBriefsForTerritoryMove(createdTerritory, null, assignedUserId);
      }

      setTerritories((prev) =>
        [...prev, createdTerritory].sort((a, b) => a.name.localeCompare(b.name))
      );
      setNewTerritoryName("");
      setNewTerritoryRepId("");
      setNewTerritoryMission("");
      setNewTerritoryLogo("");
      setNewTerritoryPriorities("");
      setNewTerritoryPrimes("");
      setShowAddTerritory(false);
      toast.success(`Added territory "${trimmedName}".`);
      await onDataChanged();
    } catch (err) {
      console.error("Failed to add territory:", err);
      toast.error("Could not add territory. Ensure the account name is unique.");
    } finally {
      setBusyKey(null);
    }
  };

  const handleSaveTerritoryEdit = async (territory: ManagedTerritory) => {
    const trimmedName = editTerritoryName.trim();
    if (!trimmedName) return;

    setBusyKey(`edit-t-${territory.id}`);
    try {
      const nextLogo = editTerritoryLogo.trim() || territory.logo || makeInlineBadgeDataUrl(trimmedName);
      const nextMission = editTerritoryMission.trim();

      const { error } = await supabase
        .from("oracle_territories")
        .update({
          name: trimmedName,
          logo: nextLogo,
          mission: nextMission,
        })
        .eq("id", territory.id);
      if (error) throw error;

      // Update latest brief for this territory's owner as well
      if (territory.user_id) {
        const { data: briefs } = await supabase
          .from("oracle_daily_briefs")
          .select("id, territories")
          .eq("user_id", territory.user_id)
          .order("date", { ascending: false })
          .limit(1);

        const latestBrief = briefs?.[0];
        if (latestBrief && Array.isArray(latestBrief.territories)) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const updatedTerritories = latestBrief.territories.map((item: any) =>
            item?.name === territory.name
              ? { ...item, name: trimmedName, logo: nextLogo, mission: nextMission }
              : item
          );
          await supabase
            .from("oracle_daily_briefs")
            .update({ territories: updatedTerritories })
            .eq("id", latestBrief.id);
        }
      }

      setTerritories((prev) =>
        prev
          .map((t) =>
            t.id === territory.id
              ? { ...t, name: trimmedName, logo: nextLogo, mission: nextMission }
              : t
          )
          .sort((a, b) => a.name.localeCompare(b.name))
      );
      setEditingTerritoryId(null);
      toast.success(`Updated "${trimmedName}".`);
      await onDataChanged();
    } catch (err) {
      console.error("Failed to update territory:", err);
      toast.error("Failed to update territory details.");
    } finally {
      setBusyKey(null);
    }
  };

  const handleDeleteTerritory = async (territory: ManagedTerritory) => {
    setBusyKey(`del-t-${territory.id}`);
    try {
      if (territory.user_id) {
        await syncBriefsForTerritoryMove(territory, territory.user_id, null);
      }

      const { error } = await supabase
        .from("oracle_territories")
        .delete()
        .eq("id", territory.id);
      if (error) throw error;

      setTerritories((prev) => prev.filter((t) => t.id !== territory.id));
      setConfirmDeleteTerritoryId(null);
      toast.success(`Removed territory "${territory.name}".`);
      await onDataChanged();
    } catch (err) {
      console.error("Failed to delete territory:", err);
      toast.error("Failed to delete territory.");
    } finally {
      setBusyKey(null);
    }
  };

  const handleAddRep = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = newRepName.trim();
    const trimmedAddr = newRepAddress.trim() || "Washington, DC";
    if (!trimmedName) return;

    setBusyKey("add-rep");
    try {
      const { data: created, error } = await supabase
        .from("oracle_users")
        .insert({ name: trimmedName, home_address: trimmedAddr })
        .select("id, name, home_address")
        .single();
      if (error) throw error;

      const createdRep = created as ManagedUser;

      // Seed an initial brief shell so the new AE immediately appears cleanly in the dashboard
      const { data: latestBrief } = await supabase
        .from("oracle_daily_briefs")
        .select("weather, commute")
        .order("date", { ascending: false })
        .limit(1);

      const firstName = trimmedName.split(" ")[0];
      await supabase.from("oracle_daily_briefs").insert({
        user_id: createdRep.id,
        date: new Date().toISOString(),
        weather: latestBrief?.[0]?.weather || "Weather refreshes on the next daily pipeline run.",
        commute: latestBrief?.[0]?.commute || "Commute refreshes on the next daily pipeline run.",
        territories: [],
        podcast_script: `Good morning, ${firstName}. Welcome to your Oracle Daily Brief. Assign territories in Manage Team and your full AI brief will generate on the next daily pipeline run.`,
      });

      setUsers((prev) =>
        [...prev, createdRep].sort((a, b) => a.name.localeCompare(b.name))
      );
      setNewRepName("");
      setNewRepAddress("Washington, DC");
      setShowAddRep(false);
      toast.success(`Added Account Executive "${trimmedName}".`);
      await onDataChanged();
    } catch (err) {
      console.error("Failed to add Account Executive:", err);
      toast.error("Could not add Account Executive. Ensure the name is unique.");
    } finally {
      setBusyKey(null);
    }
  };

  const handleSaveRepEdit = async (rep: ManagedUser) => {
    const trimmedName = editRepName.trim();
    const trimmedAddr = editRepAddress.trim() || "Washington, DC";
    if (!trimmedName) return;

    setBusyKey(`edit-rep-${rep.id}`);
    try {
      const { error } = await supabase
        .from("oracle_users")
        .update({ name: trimmedName, home_address: trimmedAddr })
        .eq("id", rep.id);
      if (error) throw error;

      setUsers((prev) =>
        prev
          .map((u) =>
            u.id === rep.id ? { ...u, name: trimmedName, home_address: trimmedAddr } : u
          )
          .sort((a, b) => a.name.localeCompare(b.name))
      );
      setEditingRepId(null);
      toast.success(`Updated Account Executive "${trimmedName}".`);
      await onDataChanged();
    } catch (err) {
      console.error("Failed to update Account Executive:", err);
      toast.error("Failed to update Account Executive.");
    } finally {
      setBusyKey(null);
    }
  };

  const handleDeleteRep = async (rep: ManagedUser) => {
    setBusyKey(`del-rep-${rep.id}`);
    try {
      // Unassign territories owned by this AE first so no foreign-key constraint blocks deletion
      const { error: unassignErr } = await supabase
        .from("oracle_territories")
        .update({ user_id: null })
        .eq("user_id", rep.id);
      if (unassignErr) throw unassignErr;

      // Remove this AE's daily briefs
      await supabase.from("oracle_daily_briefs").delete().eq("user_id", rep.id);

      const { error: delErr } = await supabase
        .from("oracle_users")
        .delete()
        .eq("id", rep.id);
      if (delErr) throw delErr;

      setUsers((prev) => prev.filter((u) => u.id !== rep.id));
      setTerritories((prev) =>
        prev.map((t) => (t.user_id === rep.id ? { ...t, user_id: null } : t))
      );
      setConfirmDeleteRepId(null);
      toast.success(`Removed "${rep.name}". Any assigned territories are now Unassigned.`);
      await onDataChanged();
    } catch (err) {
      console.error("Failed to delete Account Executive:", err);
      toast.error("Failed to remove Account Executive.");
    } finally {
      setBusyKey(null);
    }
  };

  if (!isOpen) return null;

  const territoryCountsByRep = territories.reduce<Record<string, number>>((acc, t) => {
    const key = t.user_id || "__unassigned__";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const filteredTerritories = territories.filter((t) => {
    const matchesSearch =
      !searchQuery.trim() ||
      t.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
    const matchesRep =
      filterRepId === "all" ||
      (filterRepId === "__unassigned__" ? !t.user_id : t.user_id === filterRepId);
    return matchesSearch && matchesRep;
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[88vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-zinc-800 bg-zinc-950/50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400 shrink-0">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-zinc-100">
                Manage Account Executives &amp; Territories
              </h2>
              <p className="text-xs text-zinc-400">
                Reassign accounts between reps, add or remove territories, and manage the AE cadre. Changes update both the live dashboard and the daily pipeline.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer"
            aria-label="Close Team Management Modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="px-6 pt-4 pb-3 border-b border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 bg-zinc-900/80">
          <div className="inline-flex p-1 rounded-xl bg-zinc-950/60 border border-zinc-800 gap-1">
            <button
              type="button"
              onClick={() => setActiveTab("territories")}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "territories"
                  ? `bg-sky-500 ${isLightMode ? "text-white" : "text-zinc-950"} shadow-sm`
                  : "text-zinc-400 hover:text-sky-400"
              }`}
            >
              <ArrowRightLeft className="h-3.5 w-3.5" />
              <span>Territory Assignments ({territories.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("reps")}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "reps"
                  ? `bg-sky-500 ${isLightMode ? "text-white" : "text-zinc-950"} shadow-sm`
                  : "text-zinc-400 hover:text-sky-400"
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              <span>Account Executives ({users.length})</span>
            </button>
          </div>

          {activeTab === "territories" ? (
            <button
              type="button"
              onClick={() => setShowAddTerritory((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 hover:bg-sky-500/25 text-sky-400 border border-sky-500/30 transition-colors cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{showAddTerritory ? "Cancel New Account" : "Add Territory Account"}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowAddRep((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 hover:bg-sky-500/25 text-sky-400 border border-sky-500/30 transition-colors cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{showAddRep ? "Cancel New AE" : "Add Account Executive"}</span>
            </button>
          )}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {isLoading ? (
            <div className="flex items-center justify-center py-16 gap-2 text-zinc-400 text-sm">
              <Loader2 className="h-5 w-5 animate-spin text-sky-400" />
              <span>Loading team &amp; territory assignments...</span>
            </div>
          ) : activeTab === "territories" ? (
            <>
              {/* Add Territory Form */}
              {showAddTerritory && (
                <form
                  onSubmit={handleAddTerritory}
                  className="p-4 rounded-xl bg-zinc-950/60 border border-sky-500/30 space-y-3"
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400">
                    <Building2 className="h-4 w-4" />
                    <span>New Territory Account</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                        Account Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Department of Veterans Affairs (VA)"
                        value={newTerritoryName}
                        onChange={(e) => setNewTerritoryName(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-zinc-900 border border-zinc-700/70 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                        Assigned Account Executive
                      </label>
                      <select
                        value={newTerritoryRepId}
                        onChange={(e) => setNewTerritoryRepId(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-zinc-900 border border-zinc-700/70 text-zinc-100 focus:outline-none focus:border-sky-500"
                      >
                        <option value="">Unassigned</option>
                        {users.map((u) => (
                          <option key={u.id} value={u.id}>
                            {u.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                        Mission Statement (optional)
                      </label>
                      <input
                        type="text"
                        placeholder="Brief mission overview for the Mission & Tech tab..."
                        value={newTerritoryMission}
                        onChange={(e) => setNewTerritoryMission(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-zinc-900 border border-zinc-700/70 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                        Logo / Seal URL (optional — auto-generates badge if blank)
                      </label>
                      <input
                        type="text"
                        placeholder="/logos/va.png or https://..."
                        value={newTerritoryLogo}
                        onChange={(e) => setNewTerritoryLogo(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-zinc-900 border border-zinc-700/70 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                        Tech Priorities (comma-separated, optional)
                      </label>
                      <input
                        type="text"
                        placeholder="Cloud Migration, Zero Trust, AI Modernization"
                        value={newTerritoryPriorities}
                        onChange={(e) => setNewTerritoryPriorities(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-zinc-900 border border-zinc-700/70 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                        Prime Contractors (comma-separated, optional)
                      </label>
                      <input
                        type="text"
                        placeholder="Leidos, GDIT, Booz Allen Hamilton, Accenture Federal Services"
                        value={newTerritoryPrimes}
                        onChange={(e) => setNewTerritoryPrimes(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-zinc-900 border border-zinc-700/70 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowAddTerritory(false)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={busyKey === "add-territory"}
                      className={`px-4 py-1.5 rounded-lg text-xs font-semibold bg-sky-500 hover:bg-sky-400 ${
                        isLightMode ? "text-white" : "text-zinc-950"
                      } transition-colors cursor-pointer disabled:opacity-50`}
                    >
                      {busyKey === "add-territory" ? "Creating..." : "Create Account"}
                    </button>
                  </div>
                </form>
              )}

              {/* Search + Rep Filter Bar */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="h-4 w-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Filter accounts (e.g. USSS, FEMA, CMS, IRS)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-zinc-950/60 border border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <select
                  value={filterRepId}
                  onChange={(e) => setFilterRepId(e.target.value)}
                  className="px-3 py-2 rounded-xl text-xs font-medium bg-zinc-950/60 border border-zinc-800 text-zinc-200 focus:outline-none focus:border-sky-500 sm:min-w-[230px]"
                >
                  <option value="all">All Account Executives ({territories.length})</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({territoryCountsByRep[u.id] || 0})
                    </option>
                  ))}
                  {(territoryCountsByRep["__unassigned__"] || 0) > 0 && (
                    <option value="__unassigned__">
                      Unassigned ({territoryCountsByRep["__unassigned__"]})
                    </option>
                  )}
                </select>
              </div>

              {/* Territories List */}
              <div className="space-y-2.5">
                {filteredTerritories.length === 0 ? (
                  <p className="text-center text-sm text-zinc-500 py-8">
                    No matching territory accounts found.
                  </p>
                ) : (
                  filteredTerritories.map((territory) => {
                    const isMoving = busyKey === `move-${territory.id}`;
                    const isEditing = editingTerritoryId === territory.id;
                    const isConfirmingDel = confirmDeleteTerritoryId === territory.id;

                    return (
                      <div
                        key={territory.id}
                        className="p-3.5 rounded-xl bg-zinc-800/40 border border-zinc-700/50 hover:border-zinc-600/80 transition-colors space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={territory.logo || makeInlineBadgeDataUrl(territory.name)}
                              alt={territory.name}
                              className="w-9 h-9 object-contain shrink-0 rounded-md"
                            />
                            <div className="min-w-0">
                              <p className="font-semibold text-sm text-zinc-100 truncate" title={territory.name}>
                                {territory.name}
                              </p>
                              <p className="text-[11px] text-zinc-400 truncate">
                                {territory.mission || "No mission summary set"}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <div className="relative flex items-center gap-1.5">
                              {isMoving && (
                                <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-400" />
                              )}
                              <select
                                aria-label={`Assigned AE for ${territory.name}`}
                                value={territory.user_id || ""}
                                disabled={isMoving}
                                onChange={(e) => handleReassignTerritory(territory, e.target.value)}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-zinc-900 border border-zinc-700/80 text-sky-400 focus:outline-none focus:border-sky-500 cursor-pointer disabled:opacity-50"
                              >
                                <option value="">Unassigned</option>
                                {users.map((u) => (
                                  <option key={u.id} value={u.id}>
                                    {u.name}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                if (isEditing) {
                                  setEditingTerritoryId(null);
                                } else {
                                  setEditingTerritoryId(territory.id);
                                  setEditTerritoryName(territory.name);
                                  setEditTerritoryMission(territory.mission || "");
                                  setEditTerritoryLogo(territory.logo || "");
                                  setConfirmDeleteTerritoryId(null);
                                }
                              }}
                              className="p-1.5 rounded-lg text-zinc-400 hover:text-sky-400 hover:bg-zinc-800 transition-colors cursor-pointer"
                              title="Edit account details"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setConfirmDeleteTerritoryId(isConfirmingDel ? null : territory.id);
                                setEditingTerritoryId(null);
                              }}
                              className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                              title="Delete territory account"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {isEditing && (
                          <div className="pt-3 border-t border-zinc-700/50 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div>
                              <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                                Account Name
                              </label>
                              <input
                                type="text"
                                value={editTerritoryName}
                                onChange={(e) => setEditTerritoryName(e.target.value)}
                                className="w-full px-2.5 py-1.5 rounded-lg text-xs bg-zinc-900 border border-zinc-700 text-zinc-100 focus:outline-none focus:border-sky-500"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                                Logo / Seal Path or URL
                              </label>
                              <input
                                type="text"
                                value={editTerritoryLogo}
                                onChange={(e) => setEditTerritoryLogo(e.target.value)}
                                className="w-full px-2.5 py-1.5 rounded-lg text-xs bg-zinc-900 border border-zinc-700 text-zinc-100 focus:outline-none focus:border-sky-500"
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                                Mission
                              </label>
                              <input
                                type="text"
                                value={editTerritoryMission}
                                onChange={(e) => setEditTerritoryMission(e.target.value)}
                                className="w-full px-2.5 py-1.5 rounded-lg text-xs bg-zinc-900 border border-zinc-700 text-zinc-100 focus:outline-none focus:border-sky-500"
                              />
                            </div>
                            <div className="sm:col-span-2 flex justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingTerritoryId(null)}
                                className="px-3 py-1 rounded-lg text-xs text-zinc-400 hover:text-zinc-200 cursor-pointer"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                disabled={busyKey === `edit-t-${territory.id}`}
                                onClick={() => handleSaveTerritoryEdit(territory)}
                                className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold bg-sky-500 hover:bg-sky-400 ${
                                  isLightMode ? "text-white" : "text-zinc-950"
                                } cursor-pointer disabled:opacity-50`}
                              >
                                <Check className="h-3.5 w-3.5" />
                                <span>Save</span>
                              </button>
                            </div>
                          </div>
                        )}

                        {isConfirmingDel && (
                          <div className="pt-3 border-t border-rose-500/30 flex flex-wrap items-center justify-between gap-2">
                            <p className="text-xs text-rose-400">
                              Remove <strong>{territory.name}</strong> from the application and daily pipeline?
                            </p>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteTerritoryId(null)}
                                className="px-2.5 py-1 rounded-lg text-xs text-zinc-400 hover:text-zinc-200 cursor-pointer"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                disabled={busyKey === `del-t-${territory.id}`}
                                onClick={() => handleDeleteTerritory(territory)}
                                className="px-3 py-1 rounded-lg text-xs font-semibold bg-rose-500 hover:bg-rose-600 text-white cursor-pointer disabled:opacity-50"
                              >
                                {busyKey === `del-t-${territory.id}` ? "Removing..." : "Confirm Delete"}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </>
          ) : (
            <>
              {/* Add Rep Form */}
              {showAddRep && (
                <form
                  onSubmit={handleAddRep}
                  className="p-4 rounded-xl bg-zinc-950/60 border border-sky-500/30 space-y-3"
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400">
                    <Users className="h-4 w-4" />
                    <span>New Account Executive</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Morgan"
                        value={newRepName}
                        onChange={(e) => setNewRepName(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-zinc-900 border border-zinc-700/70 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                        Home / Commute Origin
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Arlington, VA"
                        value={newRepAddress}
                        onChange={(e) => setNewRepAddress(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-zinc-900 border border-zinc-700/70 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-sky-500"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowAddRep(false)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={busyKey === "add-rep"}
                      className={`px-4 py-1.5 rounded-lg text-xs font-semibold bg-sky-500 hover:bg-sky-400 ${
                        isLightMode ? "text-white" : "text-zinc-950"
                      } transition-colors cursor-pointer disabled:opacity-50`}
                    >
                      {busyKey === "add-rep" ? "Adding..." : "Add Account Executive"}
                    </button>
                  </div>
                </form>
              )}

              {/* Account Executives List */}
              <div className="space-y-2.5">
                {users.map((rep) => {
                  const count = territoryCountsByRep[rep.id] || 0;
                  const isEditing = editingRepId === rep.id;
                  const isConfirmingDel = confirmDeleteRepId === rep.id;

                  return (
                    <div
                      key={rep.id}
                      className="p-4 rounded-xl bg-zinc-800/40 border border-zinc-700/50 hover:border-zinc-600/80 transition-colors space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2.5">
                            <h3 className="font-semibold text-sm sm:text-base text-zinc-100">
                              {rep.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => {
                                setFilterRepId(rep.id);
                                setActiveTab("territories");
                              }}
                              className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-sky-500/15 hover:bg-sky-500/25 text-sky-400 border border-sky-500/25 transition-colors cursor-pointer"
                              title="View assigned accounts"
                            >
                              {count} {count === 1 ? "Account" : "Accounts"}
                            </button>
                          </div>
                          <p className="text-xs text-zinc-400 flex items-center gap-1.5">
                            <MapPin className="h-3 w-3 text-zinc-500" />
                            <span>{rep.home_address || "Washington, DC"}</span>
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              if (isEditing) {
                                setEditingRepId(null);
                              } else {
                                setEditingRepId(rep.id);
                                setEditRepName(rep.name);
                                setEditRepAddress(rep.home_address || "Washington, DC");
                                setConfirmDeleteRepId(null);
                              }
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-sky-400 border border-zinc-700/70 transition-colors cursor-pointer"
                          >
                            <Pencil className="h-3 w-3" />
                            <span>Edit</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setConfirmDeleteRepId(isConfirmingDel ? null : rep.id);
                              setEditingRepId(null);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/25 transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>

                      {isEditing && (
                        <div className="pt-3 border-t border-zinc-700/50 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <div>
                            <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                              Full Name
                            </label>
                            <input
                              type="text"
                              value={editRepName}
                              onChange={(e) => setEditRepName(e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded-lg text-xs bg-zinc-900 border border-zinc-700 text-zinc-100 focus:outline-none focus:border-sky-500"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                              Home / Commute Origin
                            </label>
                            <input
                              type="text"
                              value={editRepAddress}
                              onChange={(e) => setEditRepAddress(e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded-lg text-xs bg-zinc-900 border border-zinc-700 text-zinc-100 focus:outline-none focus:border-sky-500"
                            />
                          </div>
                          <div className="sm:col-span-2 flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingRepId(null)}
                              className="px-3 py-1 rounded-lg text-xs text-zinc-400 hover:text-zinc-200 cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              disabled={busyKey === `edit-rep-${rep.id}`}
                              onClick={() => handleSaveRepEdit(rep)}
                              className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold bg-sky-500 hover:bg-sky-400 ${
                                isLightMode ? "text-white" : "text-zinc-950"
                              } cursor-pointer disabled:opacity-50`}
                            >
                              <Check className="h-3.5 w-3.5" />
                              <span>Save</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {isConfirmingDel && (
                        <div className="pt-3 border-t border-rose-500/30 flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs text-rose-400">
                            Remove <strong>{rep.name}</strong>?{" "}
                            {count > 0
                              ? `Their ${count} assigned ${count === 1 ? "territory" : "territories"} will be marked Unassigned so you can reassign them.`
                              : "This removes the rep from the dashboard and daily pipeline."}
                          </p>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteRepId(null)}
                              className="px-2.5 py-1 rounded-lg text-xs text-zinc-400 hover:text-zinc-200 cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              disabled={busyKey === `del-rep-${rep.id}`}
                              onClick={() => handleDeleteRep(rep)}
                              className="px-3 py-1 rounded-lg text-xs font-semibold bg-rose-500 hover:bg-rose-600 text-white cursor-pointer disabled:opacity-50"
                            >
                              {busyKey === `del-rep-${rep.id}` ? "Removing..." : "Confirm Remove"}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-3.5 border-t border-zinc-800 bg-zinc-950/50">
          <span className="text-xs text-zinc-500">
            Changes sync immediately to Supabase (`oracle_users`, `oracle_territories`, and latest briefs).
          </span>
          <button
            type="button"
            onClick={onClose}
            className={`px-4 py-2 rounded-xl text-sm font-semibold bg-sky-500 hover:bg-sky-400 ${
              isLightMode ? "text-white" : "text-zinc-950"
            } transition-colors cursor-pointer`}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
