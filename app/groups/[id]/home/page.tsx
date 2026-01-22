"use client";

import { Button } from "@heroui/button";
import { Card, CardBody, CardFooter, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Divider } from "@heroui/divider";
import { Input, Textarea } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { HeartFilledIcon, HeartIcon } from "@/components/icons";
import { useApp } from "@/contexts/app-context";
import { Activity, GroupBadge } from "@/types/app";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";

export default function GroupHomePage() {
  const { state, setState } = useApp();
  const params = useParams();
  const router = useRouter();
  const groupId = params.id as string;
  const [showEditModal, setShowEditModal] = useState(false);

  const group = state.groups.find((g) => g.id === groupId);

  // Form state for editing
  const [editName, setEditName] = useState(group?.name || "");
  const [editDescription, setEditDescription] = useState(
    group?.description || "",
  );
  const [editType, setEditType] = useState(group?.type || "");
  const [selectedMembers, setSelectedMembers] = useState<string[]>(
    group?.members || [],
  );

  // Group type options
  const groupTypes = [
    { value: "adventure", label: "Abenteuer" },
    { value: "culture", label: "Kultur" },
    { value: "social", label: "Sozial" },
    { value: "sports", label: "Sport" },
    { value: "food", label: "Essen & Trinken" },
    { value: "gaming", label: "Gaming" },
    { value: "outdoor", label: "Outdoor" },
    { value: "learning", label: "Lernen" },
    { value: "other", label: "Sonstiges" },
  ];

  // If group not found, layout will handle the error display
  if (!group) {
    return (
      <div className="flex flex-col gap-4">
        <p className="text-default-500">
          Gruppeninformationen können nicht geladen werden. Bitte versuche es
          erneut.
        </p>
      </div>
    );
  }

  const members = state.users.filter((user) => group.members.includes(user.id));

  // Get upcoming event
  const upcomingEvent = useMemo(() => {
    const now = new Date();
    const groupActivities = state.activities
      .filter((activity) => activity.groupId === groupId)
      .filter((a) => a.date >= now && a.status === "planned")
      .sort((a, b) => a.date.getTime() - b.date.getTime());

    return groupActivities[0] || null;
  }, [state.activities, groupId]);

  // Get recent posts
  const recentPosts = useMemo(() => {
    return state.posts
      .filter((post) => post.groupId === groupId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 2);
  }, [state.posts, groupId]);

  // Get badges
  const groupBadges = useMemo(() => {
    const groupActivities = state.activities.filter(
      (activity) => activity.groupId === groupId,
    );
    const completedActivities = groupActivities.filter(
      (activity) => activity.status === "completed",
    );
    const plannedActivities = groupActivities.filter(
      (activity) => activity.status === "planned",
    );

    const totalPhotos = groupActivities.reduce((count, activity) => {
      return count + activity.photos.length;
    }, 0);

    const uniqueAttractions = new Set(
      completedActivities
        .filter((activity) => activity.attractionId)
        .map((activity) => activity.attractionId),
    ).size;

    const allBadges: (GroupBadge & { checkEarned: () => boolean })[] = [
      {
        id: "first-meeting",
        name: "Erstes Treffen",
        description: "Plant euer erstes gemeinsames Treffen",
        icon: "🎉",
        earned: false,
        checkEarned: () => plannedActivities.length >= 1,
      },
      {
        id: "group-starter",
        name: "Gruppenstarter",
        description: "Die Gruppe hat 3 Mitglieder erreicht",
        icon: "👥",
        earned: false,
        checkEarned: () => group.members.length >= 3,
      },
      {
        id: "first-adventure",
        name: "Erstes Abenteuer",
        description: "Absolviert eure erste gemeinsame Aktivität",
        icon: "🌟",
        earned: false,
        checkEarned: () => completedActivities.length >= 1,
      },
      {
        id: "explorers",
        name: "Entdecker",
        description: "Besucht 5 verschiedene Attraktionen",
        icon: "🗺️",
        earned: false,
        checkEarned: () => uniqueAttractions >= 5,
      },
      {
        id: "memory-makers",
        name: "Erinnerungsschöpfer",
        description: "Teilt 5 Fotos als Gruppe",
        icon: "📸",
        earned: false,
        checkEarned: () => totalPhotos >= 5,
      },
    ];

    return allBadges
      .map((badge) => ({
        ...badge,
        earned: badge.checkEarned(),
        earnedAt: badge.checkEarned() ? new Date() : undefined,
      }))
      .sort((a, b) => {
        if (a.earned === b.earned) return 0;
        return a.earned ? -1 : 1;
      })
      .slice(0, 3);
  }, [state.activities, groupId, group.members.length]);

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

  const formatPostDate = (date: Date) => {
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInMinutes = Math.floor(diffInMs / 60000);
    const diffInHours = Math.floor(diffInMs / 3600000);
    const diffInDays = Math.floor(diffInMs / 86400000);

    if (diffInMinutes < 1) return "Gerade eben";
    if (diffInMinutes < 60) return `vor ${diffInMinutes} Min.`;
    if (diffInHours < 24) return `vor ${diffInHours} Std.`;
    if (diffInDays < 7)
      return `vor ${diffInDays} Tag${diffInDays > 1 ? "en" : ""}`;

    return date.toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "short",
    });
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

  const handleLike = (postId: string) => {
    setState((prevState) => {
      const updatedPosts = prevState.posts.map((p) => {
        if (p.id === postId) {
          const hasLiked = p.likes.includes(prevState.currentUser.id);
          return {
            ...p,
            likes: hasLiked
              ? p.likes.filter((id) => id !== prevState.currentUser.id)
              : [...p.likes, prevState.currentUser.id],
          };
        }
        return p;
      });
      return { ...prevState, posts: updatedPosts };
    });
  };

  const handleSaveGroup = () => {
    if (!group) return;

    // Ensure owner is always included
    const updatedMembers = selectedMembers.includes(group.ownerId)
      ? selectedMembers
      : [...selectedMembers, group.ownerId];

    setState((prevState) => ({
      ...prevState,
      groups: prevState.groups.map((g) =>
        g.id === groupId
          ? {
              ...g,
              name: editName.trim() || g.name,
              description: editDescription.trim() || g.description,
              type: editType || g.type,
              members: updatedMembers,
            }
          : g,
      ),
    }));
    setShowEditModal(false);
  };

  const handleOpenEditModal = () => {
    if (!group) return;
    setEditName(group.name);
    setEditDescription(group.description);
    setEditType(group.type);
    setSelectedMembers(group.members);
    setShowEditModal(true);
  };

  const toggleMember = (userId: string) => {
    if (userId === group?.ownerId) {
      // Owner cannot be removed
      return;
    }
    setSelectedMembers((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId],
    );
  };

  // Get available users to add (not current members)
  const availableUsers = state.users.filter(
    (u) => !selectedMembers.includes(u.id),
  );

  return (
    <div className="flex flex-col gap-4">
      {/* About Card */}
      <Card>
        <CardBody>
          <div className="flex items-start justify-between mb-2">
            <h2 className="text-lg font-semibold">Über</h2>
            <Button size="sm" variant="flat" onPress={handleOpenEditModal}>
              Bearbeiten
            </Button>
          </div>
          <p className="text-default-600 mb-3">{group.description}</p>
          <Chip size="sm" variant="flat" color="primary">
            {groupTypes.find((t) => t.value === group.type)?.label ||
              group.type}
          </Chip>
        </CardBody>
      </Card>

      {/* Upcoming Event */}
      {upcomingEvent && (
        <Card className="border-2 border-primary">
          <CardHeader>
            <div className="flex flex-col w-full">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Nächstes Event</h2>
                <Chip color="primary" size="sm" variant="solid">
                  Geplant
                </Chip>
              </div>
            </div>
          </CardHeader>
          <CardBody className="pt-0">
            <h3 className="text-lg font-semibold mb-1">
              {getActivityName(upcomingEvent)}
            </h3>
            <p className="text-sm text-default-500 mb-2">
              📅 {formatDate(upcomingEvent.date)}
            </p>
            <div className="flex items-center gap-2">
              <p className="text-sm text-default-500">
                {upcomingEvent.participation?.filter(
                  (p) => p.status === "accepted",
                ).length || 0}{" "}
                Teilnehmer
              </p>
            </div>
          </CardBody>
          <CardFooter>
            <Link href={`/groups/${groupId}/events`} className="w-full">
              <Button variant="light" size="sm" className="w-full">
                Alle Events anzeigen →
              </Button>
            </Link>
          </CardFooter>
        </Card>
      )}

      {/* New Idea Section */}
      <Card>
        <CardBody>
          <h2 className="text-lg font-semibold mb-2">Neue Idee?</h2>
          <p className="text-default-600 mb-3">
            Habt ihr Vorschläge für zukünftige Aktivitäten? Fügt eure Ideen zum
            Ideenspeicher hinzu und lasst die Gruppe abstimmen!
          </p>
          <Link href={`/groups/${groupId}/idea-store`}>
            <Button color="primary" className="w-full">
              Zum Ideenspeicher
            </Button>
          </Link>
        </CardBody>
      </Card>

      {/* Badges */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold">Gruppenabzeichen</h2>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="grid grid-cols-3 gap-3">
            {groupBadges.map((badge) => (
              <div
                key={badge.id}
                className={`flex flex-col items-center text-center p-3 rounded-lg ${
                  badge.earned
                    ? "bg-primary-50 border-2 border-primary-200"
                    : "bg-default-100 opacity-60"
                }`}
              >
                <div className="text-3xl mb-1">{badge.icon}</div>
                <p className="text-xs font-medium">{badge.name}</p>
              </div>
            ))}
          </div>
        </CardBody>
        <CardFooter>
          <Link href={`/groups/${groupId}/badges`} className="w-full">
            <Button variant="light" size="sm" className="w-full">
              Alle Abzeichen anzeigen →
            </Button>
          </Link>
        </CardFooter>
      </Card>

      {/* Recent Posts */}
      {recentPosts.length > 0 && (
        <Card>
          <CardHeader>
            <h2 className="text-lg font-semibold">Aktuelle Beiträge</h2>
          </CardHeader>
          <CardBody className="pt-0">
            <div className="flex flex-col gap-3">
              {recentPosts.map((post, index) => {
                const author = state.users.find((u) => u.id === post.authorId);
                const isLiked = post.likes.includes(state.currentUser.id);

                return (
                  <div key={post.id}>
                    {index > 0 && <Divider className="my-3" />}
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary font-semibold shrink-0">
                        {author?.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold text-sm">
                            {author?.name}
                          </p>
                          <p className="text-xs text-default-500">
                            {formatPostDate(post.createdAt)}
                          </p>
                        </div>
                        <p className="text-sm text-default-700 mb-2">
                          {post.content}
                        </p>
                        <Button
                          size="sm"
                          variant="light"
                          startContent={
                            isLiked ? (
                              <HeartFilledIcon className="text-danger" />
                            ) : (
                              <HeartIcon />
                            )
                          }
                          onPress={() => handleLike(post.id)}
                        >
                          {post.likes.length}
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardBody>
          <CardFooter>
            <Link href={`/groups/${groupId}/social-feed`} className="w-full">
              <Button variant="light" size="sm" className="w-full">
                Alle Beiträge anzeigen →
              </Button>
            </Link>
          </CardFooter>
        </Card>
      )}

      {/* Member Information */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between w-full">
            <h2 className="text-lg font-semibold">
              Mitglieder ({members.length})
            </h2>
            <Button
              size="sm"
              variant="flat"
              color="default"
              onPress={handleOpenEditModal}
            >
              Mitglieder einladen
            </Button>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="flex flex-col gap-2">
            {members.slice(0, 5).map((member) => (
              <div
                key={member.id}
                className="flex items-center gap-3 p-2 rounded-lg"
              >
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary font-semibold">
                  {member.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{member.name}</p>
                </div>
                {member.id === group.ownerId && (
                  <Chip size="sm" color="primary" variant="flat">
                    Besitzer
                  </Chip>
                )}
              </div>
            ))}
            {members.length > 5 && (
              <p className="text-sm text-default-500 text-center">
                +{members.length - 5} weitere Mitglieder
              </p>
            )}
          </div>
        </CardBody>
      </Card>

      {/* Edit Modal */}
      <Modal
        isOpen={showEditModal}
        onOpenChange={setShowEditModal}
        scrollBehavior="inside"
        size="sm"
        placement="center"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <h3 className="text-xl font-semibold">Gruppe bearbeiten</h3>
                <p className="text-sm text-default-500 font-normal">
                  Verwalte Gruppendetails und Mitglieder
                </p>
              </ModalHeader>
              <ModalBody>
                {/* Group Name */}
                <Input
                  label="Gruppenname"
                  placeholder="z.B. Adventure Seekers"
                  value={editName}
                  onValueChange={setEditName}
                  isRequired
                />

                {/* Group Description */}
                <Textarea
                  label="Beschreibung"
                  placeholder="Beschreibe eure Gruppe..."
                  value={editDescription}
                  onValueChange={setEditDescription}
                  minRows={3}
                  isRequired
                />

                {/* Group Type */}
                <Select
                  label="Kategorie"
                  placeholder="Wähle eine Kategorie"
                  selectedKeys={editType ? [editType] : []}
                  onSelectionChange={(keys) => {
                    const selected = Array.from(keys)[0] as string;
                    setEditType(selected);
                  }}
                  isRequired
                >
                  {groupTypes.map((type) => (
                    <SelectItem key={type.value}>{type.label}</SelectItem>
                  ))}
                </Select>

                <Divider className="my-2" />

                {/* Members Section */}
                <div>
                  <h4 className="text-sm font-semibold mb-3">
                    Mitglieder verwalten
                  </h4>

                  {/* Current Members */}
                  <div className="flex flex-col gap-2 mb-4">
                    <p className="text-xs text-default-500 mb-1">
                      Aktuelle Mitglieder ({selectedMembers.length})
                    </p>
                    {state.users
                      .filter((u) => selectedMembers.includes(u.id))
                      .map((member) => {
                        const isOwner = member.id === group?.ownerId;
                        return (
                          <div
                            key={member.id}
                            className="flex items-center gap-3 p-2 rounded-lg bg-default-50"
                          >
                            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary font-semibold text-sm">
                              {member.name.charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">
                                {member.name}
                              </p>
                              <p className="text-xs text-default-500 truncate">
                                {member.email}
                              </p>
                            </div>
                            {isOwner ? (
                              <Chip size="sm" color="primary" variant="flat">
                                Besitzer
                              </Chip>
                            ) : (
                              <Button
                                size="sm"
                                variant="flat"
                                color="danger"
                                onPress={() => toggleMember(member.id)}
                              >
                                Entfernen
                              </Button>
                            )}
                          </div>
                        );
                      })}
                  </div>

                  {/* Available Users to Add */}
                  {availableUsers.length > 0 && (
                    <div className="flex flex-col gap-2">
                      <p className="text-xs text-default-500 mb-1">
                        Mitglieder hinzufügen
                      </p>
                      <div className="flex flex-col gap-2">
                        {availableUsers.map((user) => (
                          <div
                            key={user.id}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-default-50"
                          >
                            <div className="w-8 h-8 rounded-full bg-default-200 flex items-center justify-center text-default-600 font-semibold text-sm">
                              {user.name.charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">
                                {user.name}
                              </p>
                              <p className="text-xs text-default-500 truncate">
                                {user.email}
                              </p>
                            </div>
                            <Button
                              size="sm"
                              variant="flat"
                              color="primary"
                              onPress={() => toggleMember(user.id)}
                            >
                              Hinzufügen
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Abbrechen
                </Button>
                <Button
                  color="primary"
                  onPress={handleSaveGroup}
                  isDisabled={
                    !editName.trim() ||
                    !editDescription.trim() ||
                    !editType ||
                    selectedMembers.length === 0
                  }
                >
                  Speichern
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
