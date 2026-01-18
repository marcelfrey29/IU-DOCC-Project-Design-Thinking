"use client";

import { BackIcon } from "@/components/icons";
import { useApp } from "@/contexts/app-context";
import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { Input, Textarea } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";

export default function NewIdeaPage() {
  const { state, setState } = useApp();
  const params = useParams();
  const router = useRouter();
  const groupId = params.id as string;

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [region, setRegion] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const group = state.groups.find((g) => g.id === groupId);

  // Get unique categories from attractions
  const categories = useMemo(
    () => Array.from(new Set(state.attractions.map((a) => a.category))),
    [state.attractions],
  );

  if (!group) {
    return (
      <div className="flex flex-col gap-4">
        <p className="text-default-500">
          Gruppeninformationen können nicht geladen werden.
        </p>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      return;
    }

    setIsSubmitting(true);

    const newIdea = {
      id: `idea-${crypto.randomUUID()}`,
      groupId,
      customName: name.trim(),
      customDescription: description.trim() || undefined,
      customCategory: category || undefined,
      customRegion: region.trim() || undefined,
      suggestedBy: state.currentUser.id,
      votes: [],
      comments: [],
      createdAt: new Date(),
      status: "suggested" as const,
    };

    setState((prev) => ({
      ...prev,
      ideas: [...prev.ideas, newIdea],
    }));

    // Navigate back to idea store
    router.push(`/groups/${groupId}/idea-store`);
  };

  return (
    <div className="flex flex-col gap-4 pb-4 mt-2">
      <div className="flex items-center gap-3">
        <Button
          isIconOnly
          size="sm"
          variant="light"
          onPress={() => router.push(`/groups/${groupId}/idea-store`)}
        >
          <BackIcon className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-bold">Neue Idee hinzufügen</h1>
      </div>

      <Card>
        <CardBody>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              isRequired
              label="Name"
              placeholder="z.B. Besuch im Europa-Park"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <Textarea
              label="Beschreibung"
              placeholder="Optional: Beschreibe die Aktivität"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <Select
              label="Kategorie"
              placeholder="Optional: Kategorie auswählen"
              selectedKeys={category ? [category] : []}
              onSelectionChange={(keys) => {
                const selected = Array.from(keys)[0];
                setCategory(selected ? String(selected) : "");
              }}
            >
              {categories.map((cat) => (
                <SelectItem key={cat}>{cat}</SelectItem>
              ))}
            </Select>

            <Input
              label="Region"
              placeholder="Optional: z.B. Rust, Baden-Württemberg"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
            />

            <div className="flex gap-2 mt-2">
              <Button
                className="flex-1"
                variant="flat"
                onPress={() => router.push(`/groups/${groupId}/idea-store`)}
              >
                Abbrechen
              </Button>
              <Button
                type="submit"
                className="flex-1"
                color="primary"
                isDisabled={!name.trim()}
                isLoading={isSubmitting}
              >
                Idee hinzufügen
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
