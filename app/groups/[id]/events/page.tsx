"use client";

import { PlusCircleIcon } from "@/components/icons";
import { useApp } from "@/contexts/app-context";
import { Activity } from "@/types/app";
import { Avatar } from "@heroui/avatar";
import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Divider } from "@heroui/divider";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMemo } from "react";

export default function EventsPage() {
  const { state } = useApp();
  const params = useParams();
  const router = useRouter();
  const groupId = params.id as string;

  // Get activities for this group, categorized
  const { upcomingEvent, plannedEvents, pastEvents } = useMemo(() => {
    const now = new Date();
    const groupActivities = state.activities.filter(
      (activity) => activity.groupId === groupId,
    );

    // Separate by status and time
    const future = groupActivities
      .filter((a) => a.date >= now && a.status === "planned")
      .sort((a, b) => a.date.getTime() - b.date.getTime());

    const past = groupActivities
      .filter((a) => a.date < now || a.status === "completed")
      .sort((a, b) => b.date.getTime() - a.date.getTime());

    const upcomingEvent = future[0] || null;
    // Planned events now include the upcoming event (all future events)
    const plannedEvents = future;

    return { upcomingEvent, plannedEvents, pastEvents: past };
  }, [state.activities, groupId]);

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

  const getActivityName = (activity: Activity) => {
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

  const renderEventCard = (activity: Activity, isUpcoming = false) => {
    // Get only participants who accepted
    const acceptedParticipants = state.users.filter((user) => {
      const participation = activity.participation?.find(
        (p) => p.userId === user.id,
      );
      return participation?.status === "accepted";
    });

    // Get current user participation status
    const currentUserParticipation = activity.participation?.find(
      (p) => p.userId === state.currentUser.id,
    );
    const currentUserStatus = currentUserParticipation?.status || "no_response";

    const getParticipationStatusLabel = (
      status: "accepted" | "declined" | "no_response",
    ) => {
      switch (status) {
        case "accepted":
          return "Zugesagt";
        case "declined":
          return "Abgesagt";
        default:
          return "Keine Antwort";
      }
    };

    const getParticipationStatusColor = (
      status: "accepted" | "declined" | "no_response",
    ): "success" | "danger" | "default" => {
      switch (status) {
        case "accepted":
          return "success";
        case "declined":
          return "danger";
        default:
          return "default";
      }
    };

    return (
      <Card
        key={activity.id}
        className={`cursor-pointer hover:scale-[1.02] transition-transform w-full ${isUpcoming ? "border-2 border-primary" : ""}`}
        isPressable
        onPress={() => router.push(`/groups/${groupId}/events/${activity.id}`)}
      >
        <CardHeader className="flex flex-col items-start gap-2 pb-2">
          {isUpcoming && (
            <Chip color="primary" size="sm" variant="solid" className="mb-1">
              Nächstes Event
            </Chip>
          )}
          <div className="flex justify-between items-start w-full text-left">
            <h3
              className={`text-lg ${isUpcoming ? "font-bold" : "font-semibold"}`}
            >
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
            <p className="text-sm text-default-600 mb-3 line-clamp-2">
              {activity.notes}
            </p>
          )}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-default-500">Teilnehmer:</span>
            <div className="flex -space-x-2">
              {acceptedParticipants.slice(0, 5).map((attendee) => (
                <Avatar
                  key={attendee.id}
                  className="w-6 h-6 text-tiny ring-2 ring-background"
                  name={attendee.name}
                  size="sm"
                  src={attendee.avatar}
                />
              ))}
              {acceptedParticipants.length > 5 && (
                <div className="w-6 h-6 rounded-full bg-default-200 flex items-center justify-center text-tiny ring-2 ring-background">
                  +{acceptedParticipants.length - 5}
                </div>
              )}
            </div>
            <Chip
              size="sm"
              color={getParticipationStatusColor(currentUserStatus)}
              variant="flat"
              className="ml-auto"
            >
              Du: {getParticipationStatusLabel(currentUserStatus)}
            </Chip>
          </div>
        </CardBody>
      </Card>
    );
  };

  const totalEvents =
    (upcomingEvent ? 1 : 0) + plannedEvents.length + pastEvents.length;

  return (
    <div className="flex flex-col gap-4 pb-4">
      <div className="flex justify-between items-center">
        <p className="text-default-600">
          {totalEvents === 0
            ? "Keine Events vorhanden"
            : `${totalEvents} ${totalEvents === 1 ? "Event" : "Events"}`}
        </p>
        <Button
          as={Link}
          color="primary"
          href={`/groups/${groupId}/events/new`}
          startContent={<PlusCircleIcon size={20} />}
        >
          Event planen
        </Button>
      </div>

      {totalEvents === 0 ? (
        <Card>
          <CardBody>
            <p className="text-default-500 text-center py-8">
              Noch keine Events geplant. Erstelle dein erstes Event!
            </p>
          </CardBody>
        </Card>
      ) : (
        <div className="flex flex-col gap-6">
          {/* Upcoming Event */}
          {upcomingEvent && (
            <div>
              <h2 className="text-lg font-semibold mb-3">Nächstes Event</h2>
              {renderEventCard(upcomingEvent, true)}
            </div>
          )}

          {/* Planned Events */}
          {plannedEvents.length > 0 && (
            <div>
              {upcomingEvent && <Divider className="mb-4" />}
              <h2 className="text-lg font-semibold mb-3">Geplante Events</h2>
              <div className="flex flex-col gap-3">
                {plannedEvents.map((activity) => renderEventCard(activity))}
              </div>
            </div>
          )}

          {/* Past Events */}
          {pastEvents.length > 0 && (
            <div>
              {(upcomingEvent || plannedEvents.length > 0) && (
                <Divider className="mb-4" />
              )}
              <h2 className="text-lg font-semibold mb-3">Vergangene Events</h2>
              <div className="flex flex-col gap-3">
                {pastEvents.map((activity) => renderEventCard(activity))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
