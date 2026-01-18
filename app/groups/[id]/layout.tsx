"use client";

import { Button } from "@heroui/button";
import { Tab, Tabs } from "@heroui/tabs";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import { ReactNode } from "react";

import { useApp } from "@/contexts/app-context";

export default function GroupLayout({ children }: { children: ReactNode }) {
  const { state } = useApp();
  const params = useParams();
  const pathname = usePathname();
  const router = useRouter();
  const groupId = params.id as string;

  // Find the group
  const group = state.groups.find((g) => g.id === groupId);

  // Check if we're on a "new" page (fullscreen mode)
  const isFullscreen = pathname.endsWith("/new");

  if (!group) {
    return (
      <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold">Gruppe nicht gefunden</h1>
        <Button color="primary" onPress={() => router.push("/groups")}>
          Zurück zu Gruppen
        </Button>
      </div>
    );
  }

  // Render fullscreen without header and tabs
  if (isFullscreen) {
    return <>{children}</>;
  }

  // Determine active tab based on pathname
  const getActiveTab = () => {
    if (pathname.includes("/social-feed")) return "social-feed";
    if (pathname.includes("/idea-store")) return "idea-store";
    if (pathname.includes("/events")) return "events";
    if (pathname.includes("/badges")) return "badges";
    if (pathname.includes("/settings")) return "settings";
    return "home";
  };

  return (
    <div>
      <div className="top-0 sticky z-1000 bg-background -mx-4 px-4 pt-2 pb-2">
        <div className="flex flex-col">
          <div className="flex items-center mb-1">
            <Button
              isIconOnly
              size="sm"
              variant="light"
              onPress={() => router.push("/groups")}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </Button>
            <h1 className="text-2xl font-bold">{group.name}</h1>
          </div>

          <Tabs
            selectedKey={getActiveTab()}
            aria-label="Group navigation"
            classNames={{
              tabList: "w-full",
              tab: "flex-1",
            }}
          >
            <Tab
              key="home"
              title="Start"
              as={Link}
              href={`/groups/${groupId}/home`}
            />
            <Tab
              key="social-feed"
              title="Feed"
              as={Link}
              href={`/groups/${groupId}/social-feed`}
            />
            <Tab
              key="idea-store"
              title="Ideen"
              as={Link}
              href={`/groups/${groupId}/idea-store`}
            />
            <Tab
              key="events"
              title="Events"
              as={Link}
              href={`/groups/${groupId}/events`}
            />
            <Tab
              key="badges"
              title="Abzeichen"
              as={Link}
              href={`/groups/${groupId}/badges`}
            />
        <Tab
          key="settings"
          title="Einstellungen"
          as={Link}
          href={`/groups/${groupId}/settings`}
        />
          </Tabs>

        </div>
      </div>
      <div className="mt-2">{children}</div>
    </div>
  );
}
