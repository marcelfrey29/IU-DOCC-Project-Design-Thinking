"use client";

import { BackIcon } from "@/components/icons";
import { useApp } from "@/contexts/app-context";
import { Attraction } from "@/types/app";
import { Avatar } from "@heroui/avatar";
import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Divider } from "@heroui/divider";
import { Image } from "@heroui/image";
import { Textarea } from "@heroui/input";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type ActivityDetails = {
  name: string;
  description: string | null;
  category: string | null;
  location: string | null;
  image: string | null;
  priceRange?: string;
  operatingHours?: string;
  features?: string[];
  rating?: number;
  attraction: Attraction | null;
  fromIdea: boolean;
};

export default function EventDetailPage() {
  const { state, setState } = useApp();
  const params = useParams();
  const router = useRouter();
  const groupId = params.id as string;
  const eventId = params.eventId as string;

  const [isEditNotesOpen, setIsEditNotesOpen] = useState(false);
  const [editedNotes, setEditedNotes] = useState("");
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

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

  const getActivityDetails = (): ActivityDetails => {
    // Check if this is from an idea store
    if (event.ideaId) {
      const idea = state.ideas.find((i) => i.id === event.ideaId);
      if (idea) {
        if (idea.attractionId) {
          // Idea referencing a global attraction
          const attraction = state.attractions.find(
            (a) => a.id === idea.attractionId,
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
              fromIdea: true,
            };
          }
        } else {
          // Custom idea
          return {
            name: idea.customName || "Unbenannte Idee",
            description: idea.customDescription || null,
            category: idea.customCategory || null,
            location: idea.customRegion || null,
            image: null,
            attraction: null,
            fromIdea: true,
          };
        }
      }
    }

    // Direct attraction reference
    if (event.attractionId) {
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
          fromIdea: false,
        };
      }
    }

    // Custom activity
    if (event.customName) {
      return {
        name: event.customName,
        description: null,
        category: null,
        location: null,
        image: null,
        attraction: null,
        fromIdea: false,
      };
    }

    return {
      name: "Unbekannte Aktivität",
      description: null,
      category: null,
      location: null,
      image: null,
      attraction: null,
      fromIdea: false,
    };
  };

  const activityDetails = getActivityDetails();

  // Handler functions
  const handleAcceptEvent = () => {
    setState((prev) => ({
      ...prev,
      activities: prev.activities.map((activity) => {
        if (activity.id === eventId) {
          const newParticipation =
            activity.participation?.map((p) =>
              p.userId === state.currentUser.id
                ? { ...p, status: "accepted" as const }
                : p,
            ) || [];

          // Ensure user is in attendees list
          const newAttendees = activity.attendees.includes(state.currentUser.id)
            ? activity.attendees
            : [...activity.attendees, state.currentUser.id];

          return {
            ...activity,
            participation: newParticipation,
            attendees: newAttendees,
          };
        }
        return activity;
      }),
    }));
  };

  const handleDeclineEvent = () => {
    setState((prev) => ({
      ...prev,
      activities: prev.activities.map((activity) => {
        if (activity.id === eventId) {
          const newParticipation =
            activity.participation?.map((p) =>
              p.userId === state.currentUser.id
                ? { ...p, status: "declined" as const }
                : p,
            ) || [];

          // Remove user from attendees list
          const newAttendees = activity.attendees.filter(
            (id) => id !== state.currentUser.id,
          );

          return {
            ...activity,
            participation: newParticipation,
            attendees: newAttendees,
          };
        }
        return activity;
      }),
    }));
  };

  const handleOpenEditNotes = () => {
    setEditedNotes(event.notes || "");
    setIsEditNotesOpen(true);
  };

  const handleSaveNotes = () => {
    setState((prev) => ({
      ...prev,
      activities: prev.activities.map((activity) =>
        activity.id === eventId
          ? { ...activity, notes: editedNotes.trim() || undefined }
          : activity,
      ),
    }));
    setIsEditNotesOpen(false);
  };

  const handleCancelEvent = () => {
    setState((prev) => ({
      ...prev,
      activities: prev.activities.map((activity) =>
        activity.id === eventId
          ? { ...activity, status: "cancelled" as const }
          : activity,
      ),
    }));
    setIsCancelModalOpen(false);
    // Navigate back to events page
    router.push(`/groups/${groupId}/events`);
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

  const getParticipationStatus = (userId: string) => {
    const participation = event.participation?.find((p) => p.userId === userId);
    return participation?.status || "no_response";
  };

  const getCurrentUserParticipationStatus = () => {
    return getParticipationStatus(state.currentUser.id);
  };

  const currentUserStatus = getCurrentUserParticipationStatus();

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

  // Get all group members with their participation status, sorted by status
  const membersWithStatus = useMemo(() => {
    const members = group.members.map((memberId) => {
      const user = state.users.find((u) => u.id === memberId);
      const participationStatus = getParticipationStatus(memberId);
      return {
        user,
        status: participationStatus,
      };
    });

    // Sort by status: accepted -> declined -> no_response
    return members.sort((a, b) => {
      const statusOrder = { accepted: 0, declined: 1, no_response: 2 };
      return statusOrder[a.status] - statusOrder[b.status];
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
    <div className="flex flex-col gap-4 pb-8 mt-2">
      {/* Header with back button */}
      <div className="flex items-center gap-3">
        <Button
          isIconOnly
          size="sm"
          variant="light"
          onPress={() => router.push(`/groups/${groupId}/events`)}
        >
          <BackIcon className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-bold">{activityDetails.name}</h1>
      </div>

      {/* Event Image (if available) - Fixed width */}
      {activityDetails.image &&
        (activityDetails.attraction ? (
          <Link
            href={`/activities/${activityDetails.attraction.id}`}
            className="w-full"
          >
            <Image
              alt={activityDetails.name}
              className="object-cover w-full h-48"
              classNames={{ wrapper: "w-full" }}
              src={activityDetails.image}
            />
          </Link>
        ) : (
          <Image
            alt={activityDetails.name}
            className="object-cover w-full h-48"
            classNames={{ wrapper: "w-full" }}
            src={activityDetails.image}
          />
        ))}

      {/* Accept/Decline Actions */}
      {event.status === "planned" && (
        <div className="flex gap-2">
          <Button
            color={currentUserStatus === "accepted" ? "success" : "default"}
            variant={currentUserStatus === "accepted" ? "solid" : "bordered"}
            className="flex-1"
            onPress={handleAcceptEvent}
          >
            {currentUserStatus === "accepted" ? "✓ Zugesagt" : "Zusagen"}
          </Button>
          <Button
            color={currentUserStatus === "declined" ? "danger" : "default"}
            variant={currentUserStatus === "declined" ? "solid" : "bordered"}
            className="flex-1"
            onPress={handleDeclineEvent}
          >
            {currentUserStatus === "declined" ? "✗ Abgesagt" : "Absagen"}
          </Button>
        </div>
      )}

      {/* Event Information Card */}
      <Card>
        <CardHeader className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">Event-Details</h2>
          {event.status === "planned" && (
            <Button
              size="sm"
              color="danger"
              variant="light"
              onPress={() => setIsCancelModalOpen(true)}
            >
              Event absagen
            </Button>
          )}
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
          <Divider />
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-default-500">Notizen:</span>
              <Button
                size="sm"
                variant="light"
                color="primary"
                onPress={handleOpenEditNotes}
              >
                Bearbeiten
              </Button>
            </div>
            {event.notes ? (
              <p className="text-sm">{event.notes}</p>
            ) : (
              <p className="text-sm text-default-400 italic">
                Keine Notizen vorhanden
              </p>
            )}
          </div>
        </CardBody>
      </Card>

      {/* Activity Details Card */}
      {(activityDetails.attraction || activityDetails.description) && (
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

      {/* Edit Notes Modal */}
      <Modal isOpen={isEditNotesOpen} onClose={() => setIsEditNotesOpen(false)}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Notizen bearbeiten</ModalHeader>
              <ModalBody>
                <Textarea
                  label="Notizen"
                  placeholder="Füge Notizen, Treffpunkt, Kosten oder andere Details hinzu..."
                  value={editedNotes}
                  onChange={(e) => setEditedNotes(e.target.value)}
                  minRows={6}
                />
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Abbrechen
                </Button>
                <Button color="primary" onPress={handleSaveNotes}>
                  Speichern
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Cancel Event Modal */}
      <Modal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Event absagen</ModalHeader>
              <ModalBody>
                <p>
                  Möchtest du dieses Event wirklich absagen? Diese Aktion kann
                  nicht rückgängig gemacht werden.
                </p>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Abbrechen
                </Button>
                <Button color="danger" onPress={handleCancelEvent}>
                  Event absagen
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
