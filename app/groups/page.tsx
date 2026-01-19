"use client";

import { Button } from "@heroui/button";
import { Card, CardBody, CardFooter, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useApp } from "@/contexts/app-context";

// Icon mapping for group types
const groupTypeIcons: Record<string, string> = {
  running: "🏃",
  climbing: "🧗",
  school: "🎓",
  hiking: "⛰️",
  gaming: "🎮",
  music: "🎵",
  food: "🍕",
  sports: "⚽",
  travel: "✈️",
  default: "👥",
};

export default function GroupsPage() {
  const { state } = useApp();
  const router = useRouter();

  const formatNextEvent = (date?: Date) => {
    if (!date) return null;
    const eventDate = new Date(date);
    return eventDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="flex flex-col gap-4 mt-2">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Gruppen</h1>
        <Button
          color="primary"
          size="sm"
          onPress={() => router.push("/groups/new")}
        >
          Gruppe erstellen
        </Button>
      </div>

      {state.groups.length === 0 ? (
        <Card>
          <CardBody>
            <p className="text-default-500 text-center py-4">
              Du bist noch keiner Gruppe beigetreten. Erstelle eine, um
              loszulegen!
            </p>
          </CardBody>
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {state.groups.map((group) => (
            <Card
              key={group.id}
              isPressable
              as={Link}
              href={`/groups/${group.id}/home`}
              className="border-2 border-transparent hover:border-primary transition-colors"
            >
              <CardHeader className="flex gap-3">
                <div className="text-4xl">
                  {groupTypeIcons[group.type] || groupTypeIcons.default}
                </div>
                <div className="flex flex-col flex-1">
                  <h3 className="text-lg font-semibold">{group.name}</h3>
                  <p className="text-small text-default-500">
                    {group.description}
                  </p>
                </div>
              </CardHeader>
              <CardFooter className="flex flex-col items-start gap-2 pt-0">
                {group.nextEventDate && (
                  <div className="flex items-center gap-2 text-sm text-default-600">
                    <span>📅</span>
                    <span>
                      Nächstes Event: {formatNextEvent(group.nextEventDate)}
                    </span>
                  </div>
                )}
                <Chip size="sm" variant="flat">
                  {group.members.length}{" "}
                  {group.members.length === 1 ? "Mitglied" : "Mitglieder"}
                </Chip>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
