"use client";

import { BackIcon } from "@/components/icons";
import { useApp } from "@/contexts/app-context";
import { Attraction, Idea } from "@/types/app";
import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Radio, RadioGroup } from "@heroui/radio";
import { Select, SelectItem } from "@heroui/select";
import { Textarea } from "@heroui/input";
import { Chip } from "@heroui/chip";
import { useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";

// Mock availability data - each hour slot is either "free" or "blocked"
type TimeSlot = "free" | "blocked";
type DayAvailability = { [hour: number]: TimeSlot };
type WeekAvailability = { [day: string]: DayAvailability };

// Generate mock availability for the week (static data to avoid flickering)
const STATIC_MOCK_AVAILABILITY: WeekAvailability = {
  Mo: {
    8: "free",
    9: "blocked",
    10: "free",
    11: "free",
    12: "blocked",
    13: "free",
    14: "blocked",
    15: "free",
    16: "free",
    17: "free",
    18: "free",
    19: "blocked",
    20: "free",
  },
  Di: {
    8: "free",
    9: "blocked",
    10: "free",
    11: "free",
    12: "blocked",
    13: "free",
    14: "blocked",
    15: "free",
    16: "free",
    17: "blocked",
    18: "free",
    19: "blocked",
    20: "free",
  },
  Mi: {
    8: "free",
    9: "free",
    10: "blocked",
    11: "free",
    12: "free",
    13: "blocked",
    14: "free",
    15: "free",
    16: "blocked",
    17: "free",
    18: "free",
    19: "free",
    20: "blocked",
  },
  Do: {
    8: "blocked",
    9: "free",
    10: "free",
    11: "free",
    12: "blocked",
    13: "free",
    14: "free",
    15: "blocked",
    16: "free",
    17: "free",
    18: "blocked",
    19: "free",
    20: "free",
  },
  Fr: {
    8: "free",
    9: "free",
    10: "free",
    11: "blocked",
    12: "free",
    13: "free",
    14: "blocked",
    15: "free",
    16: "free",
    17: "free",
    18: "free",
    19: "blocked",
    20: "free",
  },
  Sa: {
    8: "free",
    9: "free",
    10: "free",
    11: "free",
    12: "free",
    13: "blocked",
    14: "free",
    15: "free",
    16: "blocked",
    17: "free",
    18: "free",
    19: "free",
    20: "free",
  },
  So: {
    8: "blocked",
    9: "free",
    10: "free",
    11: "free",
    12: "free",
    13: "free",
    14: "free",
    15: "blocked",
    16: "free",
    17: "free",
    18: "blocked",
    19: "free",
    20: "free",
  },
};

export default function NewEventPage() {
  const { state, setState } = useApp();
  const params = useParams();
  const router = useRouter();
  const groupId = params.id as string;

  const [selectedDay, setSelectedDay] = useState<string>("Mo");
  const [selectedHour, setSelectedHour] = useState<number>(10);
  const [activitySource, setActivitySource] = useState<string>("idea-store");
  const [selectedIdeaId, setSelectedIdeaId] = useState<string>("");
  const [selectedAttractionId, setSelectedAttractionId] = useState<string>("");
  const [customActivityName, setCustomActivityName] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const group = state.groups.find((g) => g.id === groupId);

  // Use static mock availability data
  const availability = STATIC_MOCK_AVAILABILITY;

  // Get ideas for this group, sorted by votes
  const groupIdeas = useMemo(
    () =>
      state.ideas
        .filter((idea) => idea.groupId === groupId)
        .sort((a, b) => b.votes.length - a.votes.length),
    [state.ideas, groupId],
  );

  // Get the idea details helper
  const getIdeaDetails = (idea: Idea) => {
    if (idea.attractionId) {
      const attraction = state.attractions.find(
        (a) => a.id === idea.attractionId,
      );
      return {
        name: attraction?.name || "Unbekannte Aktivität",
        attractionId: idea.attractionId,
      };
    }
    return {
      name: idea.customName || "Unbenannte Idee",
      attractionId: undefined,
    };
  };

  if (!group) {
    return (
      <div className="flex flex-col gap-4">
        <p className="text-default-500">
          Gruppeninformationen können nicht geladen werden.
        </p>
      </div>
    );
  }

  const handleSubmit = () => {
    setIsSubmitting(true);

    let attractionId: string | undefined;
    let customName: string | undefined;

    // Determine which activity was selected
    if (activitySource === "idea-store" && selectedIdeaId) {
      const idea = groupIdeas.find((i) => i.id === selectedIdeaId);
      if (idea) {
        attractionId = idea.attractionId;
        customName = idea.customName;
      }
    } else if (activitySource === "global" && selectedAttractionId) {
      attractionId = selectedAttractionId;
    } else if (activitySource === "custom" && customActivityName.trim()) {
      customName = customActivityName.trim();
    }

    // Create a mock date based on selected day and hour
    const now = new Date();
    const dayIndex = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].indexOf(
      selectedDay,
    );
    // Monday is index 0, but getDay() returns 1 for Monday, so we need to adjust
    const currentDayIndex = now.getDay() === 0 ? 6 : now.getDay() - 1; // Convert Sunday=0 to 6, Monday=1 to 0, etc.
    const daysUntilSelectedDay = (dayIndex - currentDayIndex + 7) % 7 || 7;
    const eventDate = new Date(now);
    eventDate.setDate(now.getDate() + daysUntilSelectedDay);
    eventDate.setHours(selectedHour, 0, 0, 0);

    const newActivity = {
      id: `activity-${crypto.randomUUID()}`,
      groupId,
      attractionId: attractionId,
      customName,
      date: eventDate,
      status: "planned" as const,
      attendees: group.members,
      notes: notes.trim() || undefined,
      photos: [],
      createdAt: new Date(),
    };

    setState((prev) => ({
      ...prev,
      activities: [...prev.activities, newActivity],
    }));

    // Navigate back to events page
    router.push(`/groups/${groupId}/events`);
  };

  const isFormValid = () => {
    if (activitySource === "idea-store") {
      return selectedIdeaId !== "";
    } else if (activitySource === "global") {
      return selectedAttractionId !== "";
    } else if (activitySource === "custom") {
      return customActivityName.trim() !== "";
    }
    return false;
  };

  const days = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
  const hours = Array.from({ length: 13 }, (_, i) => i + 8); // 8-20

  return (
    <div className="flex flex-col gap-4 pb-4">
      <div className="flex items-center gap-3">
        <Button
          isIconOnly
          size="sm"
          variant="flat"
          onPress={() => router.push(`/groups/${groupId}/events`)}
        >
          <BackIcon className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-bold">Aktivität planen</h1>
      </div>

      {/* Calendar Section */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold">Datum & Uhrzeit</h3>
        </CardHeader>
        <CardBody className="gap-4">
          <p className="text-sm text-default-600">
            Verfügbarkeit der Gruppenmitglieder (Wochenansicht)
          </p>

          {/* Day selector */}
          <div className="flex gap-1 overflow-x-auto">
            {days.map((day) => (
              <Button
                key={day}
                size="sm"
                variant={selectedDay === day ? "solid" : "flat"}
                color={selectedDay === day ? "primary" : "default"}
                onPress={() => setSelectedDay(day)}
                className="flex-shrink-0"
              >
                {day}
              </Button>
            ))}
          </div>

          {/* Time grid for selected day */}
          <div className="space-y-1">
            <p className="text-sm font-medium mb-2">
              Verfügbare Zeiten am {selectedDay}:
            </p>
            <div className="grid grid-cols-4 gap-2">
              {hours.map((hour) => {
                const status = availability[selectedDay]?.[hour];
                const isFree = status === "free";
                const isSelected = selectedHour === hour;

                return (
                  <Button
                    key={hour}
                    size="sm"
                    variant={isSelected ? "solid" : "flat"}
                    color={
                      isSelected ? "primary" : isFree ? "success" : "default"
                    }
                    isDisabled={!isFree}
                    onPress={() => setSelectedHour(hour)}
                    className="text-xs"
                  >
                    {hour}:00
                  </Button>
                );
              })}
            </div>
            <div className="flex gap-4 text-xs text-default-500 mt-2">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-success" />
                <span>Frei</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-default-200" />
                <span>Belegt</span>
              </div>
            </div>
          </div>

          <Chip color="primary" variant="flat" className="mt-2">
            Ausgewählt: {selectedDay}, {selectedHour}:00 Uhr
          </Chip>
        </CardBody>
      </Card>

      {/* Activity Selection */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold">Aktivität</h3>
        </CardHeader>
        <CardBody className="gap-4">
          <RadioGroup
            label="Aktivität auswählen"
            value={activitySource}
            onValueChange={setActivitySource}
          >
            <Radio value="idea-store">Aus Ideen-Speicher</Radio>
            <Radio value="global">Aus globalem Katalog</Radio>
            <Radio value="custom">Benutzerdefinierte Aktivität</Radio>
          </RadioGroup>

          {/* Idea Store Selection */}
          {activitySource === "idea-store" && (
            <div>
              {groupIdeas.length === 0 ? (
                <p className="text-sm text-default-500">
                  Keine Ideen im Speicher. Füge zuerst Ideen hinzu.
                </p>
              ) : (
                <Select
                  label="Idee auswählen"
                  placeholder="Wähle eine Idee"
                  description={
                    groupIdeas.length > 0
                      ? "Ideen sind nach Stimmen sortiert"
                      : ""
                  }
                  selectedKeys={selectedIdeaId ? [selectedIdeaId] : []}
                  onSelectionChange={(keys) => {
                    const selected = Array.from(keys)[0];
                    setSelectedIdeaId(selected ? String(selected) : "");
                  }}
                >
                  {groupIdeas.map((idea) => {
                    const details = getIdeaDetails(idea);
                    return (
                      <SelectItem key={idea.id} textValue={details.name}>
                        <div className="flex justify-between items-center">
                          <span>{details.name}</span>
                          <Chip size="sm" variant="flat">
                            {idea.votes.length} 👍
                          </Chip>
                        </div>
                      </SelectItem>
                    );
                  })}
                </Select>
              )}
            </div>
          )}

          {/* Global Catalog Selection */}
          {activitySource === "global" && (
            <Select
              label="Aktivität aus Katalog"
              placeholder="Wähle eine Aktivität"
              selectedKeys={selectedAttractionId ? [selectedAttractionId] : []}
              onSelectionChange={(keys) => {
                const selected = Array.from(keys)[0];
                setSelectedAttractionId(selected ? String(selected) : "");
              }}
            >
              {state.attractions.map((attraction) => (
                <SelectItem key={attraction.id} textValue={attraction.name}>
                  <div className="flex flex-col">
                    <span>{attraction.name}</span>
                    <span className="text-xs text-default-400">
                      {attraction.location}
                    </span>
                  </div>
                </SelectItem>
              ))}
            </Select>
          )}

          {/* Custom Activity */}
          {activitySource === "custom" && (
            <Textarea
              label="Aktivitätsname"
              placeholder="z.B. Wanderung im Schwarzwald"
              value={customActivityName}
              onChange={(e) => setCustomActivityName(e.target.value)}
            />
          )}
        </CardBody>
      </Card>

      {/* Notes Section */}
      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold">Notizen</h3>
        </CardHeader>
        <CardBody>
          <Textarea
            label="Notizen & Zusammenarbeit"
            placeholder="Füge Notizen, Treffpunkt, Kosten oder andere Details hinzu..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            minRows={4}
          />
        </CardBody>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-2 mt-2">
        <Button
          className="flex-1"
          variant="flat"
          onPress={() => router.push(`/groups/${groupId}/events`)}
        >
          Abbrechen
        </Button>
        <Button
          className="flex-1"
          color="primary"
          isDisabled={!isFormValid()}
          isLoading={isSubmitting}
          onPress={handleSubmit}
        >
          Event erstellen
        </Button>
      </div>
    </div>
  );
}
