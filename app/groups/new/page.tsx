"use client";

import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Input, Textarea } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { useApp } from "@/contexts/app-context";

const groupTypes = [
  { key: "running", label: "🏃 Running", value: "running" },
  { key: "climbing", label: "🧗 Climbing", value: "climbing" },
  { key: "school", label: "🎓 School", value: "school" },
  { key: "hiking", label: "⛰️ Hiking", value: "hiking" },
  { key: "gaming", label: "🎮 Gaming", value: "gaming" },
  { key: "music", label: "🎵 Music", value: "music" },
  { key: "food", label: "🍕 Food", value: "food" },
  { key: "sports", label: "⚽ Sports", value: "sports" },
  { key: "travel", label: "✈️ Travel", value: "travel" },
];

export default function NewGroupPage() {
  const { state, setState } = useApp();
  const router = useRouter();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("");
  const [selectedMembers, setSelectedMembers] = useState<Set<string>>(
    new Set(),
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Generate a unique ID using crypto.randomUUID()
    const newGroupId = crypto.randomUUID();

    // Create the new group
    const newGroup = {
      id: newGroupId,
      name,
      description,
      type,
      members: [state.currentUser.id, ...Array.from(selectedMembers)],
      createdAt: new Date(),
      ownerId: state.currentUser.id,
    };

    // Update state with the new group
    setState((prev) => ({
      ...prev,
      groups: [...prev.groups, newGroup],
    }));

    // Redirect to the new group's home page
    router.push(`/groups/${newGroupId}/home`);
  };

  const availableUsers = state.users.filter(
    (user) => user.id !== state.currentUser.id,
  );

  const handleMemberSelection = (keys: "all" | Set<string>) => {
    if (keys === "all") {
      setSelectedMembers(new Set(availableUsers.map((u) => u.id)));
    } else {
      setSelectedMembers(keys);
    }
  };

  return (
    <div className="flex flex-col gap-4 mt-2">
      <div className="flex items-center gap-3">
        <Button
          isIconOnly
          size="sm"
          variant="light"
          onPress={() => router.back()}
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
        <h1 className="text-2xl font-bold">Gruppe erstellen</h1>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold">Gruppendetails</h2>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              isRequired
              label="Gruppenname"
              placeholder="Gruppennamen eingeben"
              value={name}
              onValueChange={setName}
            />

            <Textarea
              isRequired
              label="Beschreibung"
              placeholder="Beschreibe deine Gruppe"
              value={description}
              onValueChange={setDescription}
            />

            <Select
              isRequired
              label="Gruppentyp"
              placeholder="Wähle einen Gruppentyp"
              selectedKeys={type ? [type] : []}
              onSelectionChange={(keys) => {
                const selected = Array.from(keys)[0] as string;
                setType(selected);
              }}
            >
              {groupTypes.map((groupType) => (
                <SelectItem key={groupType.key} value={groupType.value}>
                  {groupType.label}
                </SelectItem>
              ))}
            </Select>

            <Select
              label="Mitglieder einladen"
              placeholder="Wähle Mitglieder zum Einladen"
              selectionMode="multiple"
              selectedKeys={selectedMembers}
              onSelectionChange={handleMemberSelection}
            >
              {availableUsers.map((user) => (
                <SelectItem key={user.id} value={user.id}>
                  {user.name}
                </SelectItem>
              ))}
            </Select>

            <div className="flex gap-2 justify-end mt-2">
              <Button variant="light" onPress={() => router.back()}>
                Abbrechen
              </Button>
              <Button
                color="primary"
                type="submit"
                isDisabled={!name || !description || !type}
              >
                Gruppe erstellen
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
