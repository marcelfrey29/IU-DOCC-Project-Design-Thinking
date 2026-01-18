"use client";

import { PlusCircleIcon } from "@/components/icons";
import { useApp } from "@/contexts/app-context";
import { Avatar } from "@heroui/avatar";
import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo } from "react";

export default function EventsPage() {
  const { state } = useApp();
  const params = useParams();
  const groupId = params.id as string;

  // Get activities for this group
  const groupActivities = useMemo(
    () =>
      state.activities
        .filter((activity) => activity.groupId === groupId)
        .sort((a, b) => a.date.getTime() - b.date.getTime()),
    [state.activities, groupId],
  );

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("de-DE", {
      weekday: "short",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const getActivityName = (activity: (typeof groupActivities)[0]) => {
    if (activity.customName) {
      return activity.customName;
    }
    const attraction = state.attractions.find(
      (a) => a.id === activity.attractionId,
    );
    return attraction?.name || "Unbekannte Aktivität";
  };

  const getStatusColor = (
    status: "planned" | "completed" | "cancelled",
  ): "default" | "success" | "danger" => {
    switch (status) {
      case "completed":
        return "success";
      case "cancelled":
        return "danger";
      default:
        return "default";
    }
  };

  const getStatusLabel = (status: "planned" | "completed" | "cancelled") => {
    switch (status) {
      case "completed":
        return "Abgeschlossen";
      case "cancelled":
        return "Abgesagt";
      default:
        return "Geplant";
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <p className="text-default-600">
          {groupActivities.length === 0
            ? "Keine geplanten Aktivitäten"
            : `${groupActivities.length} ${groupActivities.length === 1 ? "Aktivität" : "Aktivitäten"}`}
        </p>
        <Button
          as={Link}
          color="primary"
          href={`/groups/${groupId}/events/new`}
          startContent={<PlusCircleIcon size={20} />}
        >
          Aktivität planen
        </Button>
      </div>

      {groupActivities.length === 0 ? (
        <Card>
          <CardBody>
            <p className="text-default-500 text-center py-8">
              Noch keine Events geplant. Erstelle deine erste Aktivität!
            </p>
          </CardBody>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {groupActivities.map((activity) => {
            const attendees = state.users.filter((user) =>
              activity.attendees.includes(user.id),
            );

            return (
              <Card key={activity.id}>
                <CardHeader className="flex flex-col items-start gap-2 pb-2">
                  <div className="flex justify-between items-start w-full">
                    <h3 className="text-lg font-semibold">
                      {getActivityName(activity)}
                    </h3>
                    <Chip
                      size="sm"
                      color={getStatusColor(activity.status)}
                      variant="flat"
                    >
                      {getStatusLabel(activity.status)}
                    </Chip>
                  </div>
                  <p className="text-sm text-default-500">
                    {formatDate(activity.date)}
                  </p>
                </CardHeader>
                <CardBody className="pt-2">
                  {activity.notes && (
                    <p className="text-sm text-default-600 mb-3">
                      {activity.notes}
                    </p>
                  )}
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-default-500">
                      Teilnehmer:
                    </span>
                    <div className="flex -space-x-2">
                      {attendees.slice(0, 5).map((attendee) => (
                        <Avatar
                          key={attendee.id}
                          className="w-6 h-6 text-tiny ring-2 ring-background"
                          name={attendee.name}
                          size="sm"
                          src={attendee.avatar}
                        />
                      ))}
                      {attendees.length > 5 && (
                        <div className="w-6 h-6 rounded-full bg-default-200 flex items-center justify-center text-tiny ring-2 ring-background">
                          +{attendees.length - 5}
                        </div>
                      )}
                    </div>
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
