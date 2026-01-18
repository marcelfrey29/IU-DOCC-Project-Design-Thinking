"use client";

import { BackIcon } from "@/components/icons";
import { useApp } from "@/contexts/app-context";
import { Avatar } from "@heroui/avatar";
import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Divider } from "@heroui/divider";
import { Image } from "@heroui/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMemo } from "react";

export default function EventDetailPage() {
  const { state } = useApp();
  const params = useParams();
  const router = useRouter();
  const groupId = params.id as string;
  const eventId = params.eventId as string;

  // Find the event
  const event = useMemo(
    () => state.activities.find((a) => a.id === eventId),
    [state.activities, eventId],
  );

  // Find the group
  const group = useMemo(
    () => state.groups.find((g) => g.id === groupId),
    [state.groups, groupId],
  );

  if (!event || !group) {
    return (
      <div className="flex flex-col gap-4 p-4">
        <Button
          isIconOnly
          size="sm"
          variant="flat"
          onPress={() => router.push(`/groups/${groupId}/events`)}
        >
          <BackIcon className="w-5 h-5" />
        </Button>
        <p className="text-default-500">Event nicht gefunden.</p>
      </div>
    );
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("de-DE", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const getActivityDetails = () => {
    if (event.customName) {
      return {
        name: event.customName,
        description: null,
        category: null,
        location: null,
        image: null,
        attraction: null,
      };
    }

    const attraction = state.attractions.find(
      (a) => a.id === event.attractionId,
    );

    if (attraction) {
      return {
        name: attraction.name,
        description: attraction.description,
        category: attraction.category,
        location: attraction.location,
        image: attraction.images[0],
        priceRange: attraction.priceRange,
        operatingHours: attraction.operatingHours,
        features: attraction.features,
        rating: attraction.rating,
        attraction,
      };
    }

    return {
      name: "Unbekannte Aktivität",
      description: null,
      category: null,
      location: null,
      image: null,
      attraction: null,
    };
  };

  const activityDetails = getActivityDetails();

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

  const getParticipationStatus = (userId: string) => {
    const participation = event.participation?.find((p) => p.userId === userId);
    return participation?.status || "no_response";
  };

  const getParticipationLabel = (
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

  const getParticipationColor = (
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

  // Get all group members with their participation status
  const membersWithStatus = useMemo(() => {
    return group.members.map((memberId) => {
      const user = state.users.find((u) => u.id === memberId);
      const participationStatus = getParticipationStatus(memberId);
      return {
        user,
        status: participationStatus,
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [group.members, state.users, event.participation]);

  // Count participation
  const participationCounts = useMemo(() => {
    const accepted = membersWithStatus.filter(
      (m) => m.status === "accepted",
    ).length;
    const declined = membersWithStatus.filter(
      (m) => m.status === "declined",
    ).length;
    const noResponse = membersWithStatus.filter(
      (m) => m.status === "no_response",
    ).length;
    return { accepted, declined, noResponse };
  }, [membersWithStatus]);

  return (
    <div className="flex flex-col gap-4 p-4 pb-8">
      {/* Header with back button */}
      <div className="flex items-center gap-3">
        <Button
          isIconOnly
          size="sm"
          variant="flat"
          onPress={() => router.push(`/groups/${groupId}/events`)}
        >
          <BackIcon className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-bold">{activityDetails.name}</h1>
      </div>

      {/* Event Image (if available) */}
      {activityDetails.image && (
        <Card className="w-full">
          <CardBody className="p-0">
            {activityDetails.attraction ? (
              <Link href={`/activities/${activityDetails.attraction.id}`}>
                <Image
                  alt={activityDetails.name}
                  className="object-cover w-full h-48"
                  src={activityDetails.image}
                />
              </Link>
            ) : (
              <Image
                alt={activityDetails.name}
                className="object-cover w-full h-48"
                src={activityDetails.image}
              />
            )}
          </CardBody>
        </Card>
      )}

      {/* Event Information Card */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold">Event-Details</h2>
        </CardHeader>
        <CardBody className="gap-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-default-500">Status:</span>
            <Chip size="sm" color={getStatusColor(event.status)} variant="flat">
              {getStatusLabel(event.status)}
            </Chip>
          </div>
          <Divider />
          <div className="flex flex-col gap-1">
            <span className="text-sm text-default-500">Datum & Uhrzeit:</span>
            <span className="text-sm font-medium">
              {formatDate(event.date)}
            </span>
          </div>
          {event.notes && (
            <>
              <Divider />
              <div className="flex flex-col gap-1">
                <span className="text-sm text-default-500">Notizen:</span>
                <p className="text-sm">{event.notes}</p>
              </div>
            </>
          )}
        </CardBody>
      </Card>

      {/* Activity Details Card */}
      {activityDetails.attraction && (
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold">Aktivitäts-Details</h2>
          </CardHeader>
          <CardBody className="gap-3">
            {activityDetails.description && (
              <>
                <p className="text-sm text-default-600">
                  {activityDetails.description}
                </p>
                <Divider />
              </>
            )}
            <div className="flex flex-wrap gap-2">
              {activityDetails.category && (
                <Chip size="sm" variant="flat">
                  {activityDetails.category}
                </Chip>
              )}
              {activityDetails.priceRange && (
                <Chip size="sm" variant="flat">
                  {activityDetails.priceRange}
                </Chip>
              )}
              {activityDetails.rating && (
                <Chip size="sm" variant="flat" color="warning">
                  ⭐ {activityDetails.rating}
                </Chip>
              )}
            </div>
            {activityDetails.location && (
              <>
                <Divider />
                <div className="flex flex-col gap-1">
                  <span className="text-sm text-default-500">Ort:</span>
                  <span className="text-sm">{activityDetails.location}</span>
                </div>
              </>
            )}
            {activityDetails.operatingHours && (
              <>
                <Divider />
                <div className="flex flex-col gap-1">
                  <span className="text-sm text-default-500">
                    Öffnungszeiten:
                  </span>
                  <span className="text-sm">
                    {activityDetails.operatingHours}
                  </span>
                </div>
              </>
            )}
            {activityDetails.features &&
              activityDetails.features.length > 0 && (
                <>
                  <Divider />
                  <div className="flex flex-col gap-2">
                    <span className="text-sm text-default-500">Features:</span>
                    <div className="flex flex-wrap gap-2">
                      {activityDetails.features.map((feature) => (
                        <Chip key={feature} size="sm" variant="dot">
                          {feature}
                        </Chip>
                      ))}
                    </div>
                  </div>
                </>
              )}
            {activityDetails.attraction && (
              <>
                <Divider />
                <Button
                  as={Link}
                  color="primary"
                  variant="flat"
                  href={`/activities/${activityDetails.attraction.id}`}
                  fullWidth
                >
                  Mehr Details anzeigen
                </Button>
              </>
            )}
          </CardBody>
        </Card>
      )}

      {/* Participants Card */}
      <Card>
        <CardHeader className="flex flex-col items-start gap-2">
          <h2 className="text-lg font-semibold">Teilnehmer</h2>
          <div className="flex gap-2 text-xs">
            <Chip size="sm" color="success" variant="flat">
              {participationCounts.accepted} Zugesagt
            </Chip>
            <Chip size="sm" color="danger" variant="flat">
              {participationCounts.declined} Abgesagt
            </Chip>
            <Chip size="sm" color="default" variant="flat">
              {participationCounts.noResponse} Keine Antwort
            </Chip>
          </div>
        </CardHeader>
        <CardBody className="gap-3">
          {membersWithStatus.map(({ user, status }) => {
            if (!user) return null;
            return (
              <div
                key={user.id}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <Avatar
                    name={user.name}
                    size="sm"
                    src={user.avatar}
                    className="flex-shrink-0"
                  />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{user.name}</span>
                    {user.email && (
                      <span className="text-xs text-default-400">
                        {user.email}
                      </span>
                    )}
                  </div>
                </div>
                <Chip
                  size="sm"
                  color={getParticipationColor(status)}
                  variant="flat"
                  className="flex-shrink-0"
                >
                  {getParticipationLabel(status)}
                </Chip>
              </div>
            );
          })}
        </CardBody>
      </Card>
    </div>
  );
}
