"use client";

import { BackIcon } from "@/components/icons";
import { useApp } from "@/contexts/app-context";
import { Idea } from "@/types/app";
import { Avatar } from "@heroui/avatar";
import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Textarea } from "@heroui/input";
import { Radio, RadioGroup } from "@heroui/radio";
import { Select, SelectItem } from "@heroui/select";
import { useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";

// Mock availability data - shows which users are available at each hour
type HourAvailability = {
  availableUserIds: string[];
};
type DayAvailability = { [hour: number]: HourAvailability };

// Generate mock availability for a date
const generateMockAvailabilityForDate = (
  date: Date,
  userIds: string[],
): DayAvailability => {
  const availability: DayAvailability = {};
  const dateStr = date.toDateString();
  // Use date string as seed for consistent random generation
  const seed = dateStr
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);

  for (let hour = 6; hour <= 22; hour++) {
    // Generate pseudo-random availability based on date and hour
    const hourSeed = seed + hour;
    const availableCount = hourSeed % userIds.length;
    const shuffledUsers = [...userIds].sort(
      (a, b) => a.charCodeAt(0) + hourSeed - (b.charCodeAt(0) + hourSeed),
    );
    availability[hour] = {
      availableUserIds: shuffledUsers.slice(0, availableCount),
    };
  }

  return availability;
};

export default function NewEventPage() {
  const { state, setState } = useApp();
  const params = useParams();
  const router = useRouter();
  const groupId = params.id as string;

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedHour, setSelectedHour] = useState<number>(10);
  const [activitySource, setActivitySource] = useState<string>("idea-store");
  const [selectedIdeaId, setSelectedIdeaId] = useState<string>("");
  const [selectedAttractionId, setSelectedAttractionId] = useState<string>("");
  const [customActivityName, setCustomActivityName] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());

  const group = state.groups.find((g) => g.id === groupId);

  // Generate availability for selected date
  const availability = useMemo(() => {
    if (!group) return {};
    return generateMockAvailabilityForDate(selectedDate, group.members);
  }, [selectedDate, group]);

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

    // Create event date from selected date and hour
    const eventDate = new Date(selectedDate);
    eventDate.setHours(selectedHour, 0, 0, 0);

    // Initialize participation status for all group members
    const participation = group.members.map((memberId) => ({
      userId: memberId,
      status: "no_response" as const,
    }));

    const newActivity = {
      id: `activity-${crypto.randomUUID()}`,
      groupId,
      attractionId: attractionId,
      customName,
      date: eventDate,
      status: "planned" as const,
      attendees: group.members,
      participation,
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

  // Calendar helpers
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const formatMonth = (date: Date) => {
    return new Intl.DateTimeFormat("de-DE", {
      month: "long",
      year: "numeric",
    }).format(date);
  };

  const formatSelectedDate = (date: Date) => {
    return new Intl.DateTimeFormat("de-DE", {
      weekday: "short",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date);
  };

  const isSameDay = (date1: Date, date2: Date) => {
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    );
  };

  const isToday = (date: Date) => {
    return isSameDay(date, new Date());
  };

  const changeMonth = (offset: number) => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() + offset);
    setCurrentMonth(newMonth);
  };

  // Get color for availability slot based on member count
  const getAvailabilityColor = (
    availableCount: number,
    totalCount: number,
    isSelected: boolean,
  ) => {
    if (isSelected) return "bg-primary text-primary-foreground";

    const ratio = availableCount / totalCount;
    if (ratio === 0) return "bg-default-100 text-default-600"; // Gray for no one available
    if (ratio <= 0.33) return "bg-success-100 text-success-700"; // Light green
    if (ratio <= 0.66) return "bg-success-300 text-success-900"; // Medium green
    return "bg-success text-success-foreground"; // Dark green for most/all available
  };

  const hours = Array.from({ length: 24 }, (_, i) => i);
  const { daysInMonth, startingDayOfWeek, year, month } =
    getDaysInMonth(currentMonth);
  const weekDays = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];

  return (
    <div className="flex flex-col gap-4 pb-4 mt-2">
      <div className="flex items-center gap-3">
        <Button
          isIconOnly
          size="sm"
          variant="light"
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
            Wähle ein Datum und eine Uhrzeit für die Aktivität
          </p>

          {/* Month Calendar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between mb-2">
              <Button
                isIconOnly
                size="sm"
                variant="flat"
                onPress={() => changeMonth(-1)}
              >
                ‹
              </Button>
              <span className="font-semibold">{formatMonth(currentMonth)}</span>
              <Button
                isIconOnly
                size="sm"
                variant="flat"
                onPress={() => changeMonth(1)}
              >
                ›
              </Button>
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
              {/* Week day headers */}
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-medium text-default-500 py-1"
                >
                  {day}
                </div>
              ))}

              {/* Empty cells for days before month starts */}
              {Array.from({ length: startingDayOfWeek }).map((_, index) => (
                <div key={`empty-${index}`} className="" />
              ))}

              {/* Calendar days */}
              {Array.from({ length: daysInMonth }).map((_, index) => {
                const day = index + 1;
                const date = new Date(year, month, day);
                const isSelected = isSameDay(date, selectedDate);
                const isCurrentDay = isToday(date);
                const isPast =
                  date < new Date() && !isSameDay(date, new Date());

                return (
                  <Button
                    key={day}
                    size="sm"
                    variant={isSelected ? "solid" : "flat"}
                    color={isSelected ? "primary" : "default"}
                    className={`aspect-square p-0 min-w-0 ml-auto mr-auto ${
                      isCurrentDay && !isSelected ? "ring-2 ring-danger" : ""
                    } ${isPast ? "opacity-50" : ""}`}
                    onPress={() => setSelectedDate(date)}
                  >
                    {day}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Time slots with availability */}
          <div className="space-y-2 mt-2">
            <p className="text-sm font-medium">
              Verfügbarkeit am {formatSelectedDate(selectedDate)}:
            </p>
            <div className="grid grid-cols-4 gap-2">
              {hours.map((hour) => {
                const hourAvailability = availability[hour];
                const availableCount =
                  hourAvailability?.availableUserIds.length || 0;
                const totalCount = group.members.length;
                const isSelected = selectedHour === hour;
                const availableUsers = hourAvailability
                  ? state.users.filter((u) =>
                      hourAvailability.availableUserIds.includes(u.id),
                    )
                  : [];

                return (
                  <Button
                    key={hour}
                    size="sm"
                    variant="flat"
                    className={`flex flex-col items-center gap-0 h-auto py-2 ${getAvailabilityColor(
                      availableCount,
                      totalCount,
                      isSelected,
                    )}`}
                    onPress={() => setSelectedHour(hour)}
                  >
                    <span className="text-xs font-semibold">{hour}:00</span>
                    <div className="flex -space-x-1">
                      <span className="flex -space-x-1 mr-4">
                        {availableUsers.slice(0, 3).map((user) => (
                          <Avatar
                            key={user.id}
                            className="w-4 h-4 text-tiny ring-1 ring-background"
                            name={user.name}
                            size="sm"
                            src={user.avatar}
                          />
                        ))}
                        {availableCount > 3 && (
                          <div className="w-4 h-4 rounded-full bg-default-300 flex items-center justify-center text-tiny ring-1 ring-background">
                            +{availableCount - 3}
                          </div>
                        )}
                      </span>
                      <span
                        className={`text-xs ${availableCount > 0 ? "pl-2" : ""}`}
                      >
                        ({availableCount}/{totalCount})
                      </span>
                    </div>
                  </Button>
                );
              })}
            </div>
            {/* <div className="flex gap-4 text-xs text-default-500 mt-2">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-success" />
                <span>Alle verfügbar</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-success-300" />
                <span>Viele verfügbar</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-success-100" />
                <span>Wenige verfügbar</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-default-100" />
                <span>Niemand verfügbar</span>
              </div>
            </div> */}
          </div>

          <Chip color="primary" variant="flat" className="mt-2">
            Ausgewählt: {formatSelectedDate(selectedDate)}, {selectedHour}:00
            Uhr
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
