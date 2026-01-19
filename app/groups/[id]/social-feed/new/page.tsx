"use client";

import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { Textarea } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { Switch } from "@heroui/switch";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

import { useApp } from "@/contexts/app-context";

export default function NewPostPage() {
  const { state, setState } = useApp();
  const params = useParams();
  const router = useRouter();
  const groupId = params.id as string;

  const [content, setContent] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [selectedActivityId, setSelectedActivityId] = useState<string>("");

  // Get the group
  const group = state.groups.find((g) => g.id === groupId);

  // Get activities for this group (both planned and completed)
  const groupActivities = state.activities.filter((a) => a.groupId === groupId);

  const handleSubmit = () => {
    if (!content.trim()) {
      return;
    }

    const newPost = {
      id: `post-${crypto.randomUUID()}`,
      groupId,
      authorId: state.currentUser.id,
      content: content.trim(),
      activityId: selectedActivityId || undefined,
      isPublic,
      likes: [],
      createdAt: new Date(),
    };

    setState((prevState) => ({
      ...prevState,
      posts: [newPost, ...prevState.posts],
    }));

    router.push(`/groups/${groupId}/social-feed`);
  };

  if (!group) {
    return null;
  }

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
        <h1 className="text-2xl font-bold">Neuer Beitrag</h1>
      </div>

      <Card>
        <CardBody className="gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Was möchtest du teilen?
            </label>
            <Textarea
              placeholder="Schreibe etwas..."
              value={content}
              onValueChange={setContent}
              minRows={4}
              maxRows={8}
              maxLength={500}
              description={`${content.length}/500 Zeichen`}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Event (optional)
            </label>
            <Select
              placeholder="Event auswählen"
              selectedKeys={selectedActivityId ? [selectedActivityId] : []}
              onSelectionChange={(keys) => {
                const selected = Array.from(keys)[0];
                setSelectedActivityId(selected ? String(selected) : "");
              }}
            >
              {groupActivities.map((activity) => {
                const attraction = activity.attractionId
                  ? state.attractions.find(
                      (a) => a.id === activity.attractionId,
                    )
                  : null;
                const name = attraction?.name || activity.customName || "Event";
                const date = activity.date.toLocaleDateString("de-DE");

                return (
                  <SelectItem key={activity.id} textValue={`${name} - ${date}`}>
                    {name} - {date}
                  </SelectItem>
                );
              })}
            </Select>
          </div>

          <div className="flex items-center justify-between p-3 bg-default-100 rounded-lg">
            <div>
              <p className="font-medium text-sm">Öffentlich</p>
              <p className="text-xs text-default-500">
                {isPublic
                  ? "Erscheint im globalen Feed"
                  : "Nur für Gruppenmitglieder sichtbar"}
              </p>
            </div>
            <Switch isSelected={isPublic} onValueChange={setIsPublic} />
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              variant="flat"
              onPress={() => router.back()}
              className="flex-1"
            >
              Abbrechen
            </Button>
            <Button
              color="primary"
              onPress={handleSubmit}
              isDisabled={!content.trim()}
              className="flex-1"
            >
              Posten
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
