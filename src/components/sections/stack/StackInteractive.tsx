"use client";

import React, { useRef, useState } from "react";
import { Layout, Server, ShieldCheck, Puzzle } from "lucide-react";
import {
  SKILL_GROUPS,
  TECH_MARQUEE_ROW_1,
  TECH_MARQUEE_ROW_2,
  TECH_META,
} from "@/data";
import { Reveal } from "@/components/ui/Reveal";
import {
  LogoLoop3D,
  type LogoLoopItem,
  type LogoLoopRow,
} from "@/components/ui/LogoLoop3D";
import { SpotlightBentoCard } from "@/components/ui/SpotlightBentoCard";

const PILLAR_ICONS = [Layout, Server, ShieldCheck, Puzzle];

function mapItems(list: string[]): LogoLoopItem[] {
  return list.map((name) => {
    const meta = TECH_META[name] ?? {
      group: "Frontend & Interactive Editors",
      iconKey: "code",
    };
    return {
      name,
      group: meta.group,
      iconKey: meta.iconKey,
    };
  });
}

const LOOP_ROWS: LogoLoopRow[] = [
  {
    items: mapItems(TECH_MARQUEE_ROW_1),
    direction: "left",
    baseSpeed: 42,
  },
  {
    items: mapItems(TECH_MARQUEE_ROW_2),
    direction: "right",
    baseSpeed: 36,
  },
];

export function StackInteractive() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null);
  const [pinnedGroup, setPinnedGroup] = useState<string | null>(null);

  const activeGroup = hoveredGroup ?? pinnedGroup;

  return (
    <>
      <Reveal delayMs={60}>
        <div className="mb-12">
          <LogoLoop3D rows={LOOP_ROWS} activeGroup={activeGroup} />
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-gray-500 font-geist">
            <span>Drag or hover ribbons to inspect</span>
            <span className="text-gray-700">·</span>
            <span>
              {pinnedGroup ? (
                <>
                  Filtering <span className="text-emerald-400">{pinnedGroup}</span>{" "}
                  <button
                    type="button"
                    onClick={() => setPinnedGroup(null)}
                    className="ml-1 underline hover:text-white cursor-pointer"
                  >
                    (clear)
                  </button>
                </>
              ) : (
                "Hover or click a domain below to highlight stack"
              )}
            </span>
          </div>
        </div>
      </Reveal>

      <div
        ref={gridRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        {SKILL_GROUPS.map((group, index) => {
          const Icon = PILLAR_ICONS[index] || Layout;
          const eyebrow = String(index + 1).padStart(2, "0");
          const isActive = activeGroup === group.category;

          return (
            <Reveal key={group.category} delayMs={index * 70}>
              <SpotlightBentoCard
                title={group.category}
                eyebrow={eyebrow}
                skills={group.skills}
                icon={<Icon className="w-5 h-5" />}
                isActive={isActive}
                gridRef={gridRef}
                onActivate={() => setHoveredGroup(group.category)}
                onDeactivate={() =>
                  setHoveredGroup((prev) =>
                    prev === group.category ? null : prev
                  )
                }
                onTogglePin={() =>
                  setPinnedGroup((prev) =>
                    prev === group.category ? null : group.category
                  )
                }
              />
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
