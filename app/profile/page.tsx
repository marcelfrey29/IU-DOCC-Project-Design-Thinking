"use client";

import { Avatar } from "@heroui/avatar";
import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Input, Textarea } from "@heroui/input";
import { Link } from "@heroui/link";
import { useState } from "react";

import { useApp } from "@/contexts/app-context";

export default function ProfilePage() {
  const { state, setState } = useApp();
  const { currentUser, groups, activities, userStats } = state;

  // Calculate user statistics
  const userGroups = groups.filter((group) =>
    group.members.includes(currentUser.id),
  );
  const userActivitiesCompleted = activities.filter(
    (activity) =>
      activity.status === "completed" &&
      activity.attendees.includes(currentUser.id),
  );
  const userActivitiesPlanned = activities.filter(
    (activity) =>
      activity.status === "planned" &&
      activity.attendees.includes(currentUser.id),
  );
  const totalPhotos = activities.reduce((count, activity) => {
    return (
      count +
      activity.photos.filter((photo) => photo.uploadedBy === currentUser.id)
        .length
    );
  }, 0);

  // Mock badges based on activity
  const badges = [
    {
      id: "first-group",
      name: "Erster Beitritt",
      description: "Trete deiner ersten Gruppe bei",
      icon: "👥",
      earned: userGroups.length > 0,
    },
    {
      id: "social-butterfly",
      name: "Sozialer Schmetterling",
      description: "Trete 3 Gruppen bei",
      icon: "🦋",
      earned: userGroups.length >= 3,
    },
    {
      id: "first-adventure",
      name: "Erstes Abenteuer",
      description: "Nimm an deiner ersten Aktivität teil",
      icon: "🌟",
      earned: userActivitiesCompleted.length > 0,
    },
    {
      id: "explorer",
      name: "Entdecker",
      description: "Besuche 5 verschiedene Attraktionen",
      icon: "🗺️",
      earned: userActivitiesCompleted.length >= 5,
    },
    {
      id: "memory-keeper",
      name: "Erinnerungsbewahrer",
      description: "Teile 10 Fotos",
      icon: "📸",
      earned: totalPhotos >= 10,
    },
    {
      id: "planner",
      name: "Planer",
      description: "Plane 3 Aktivitäten",
      icon: "📅",
      earned: userActivitiesPlanned.length >= 3,
    },
  ];

  const earnedBadges = badges.filter((badge) => badge.earned);
  const lockedBadges = badges.filter((badge) => !badge.earned);

  // Edit mode state
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(currentUser.name);
  const [editedBio, setEditedBio] = useState(currentUser.bio || "");
  const [editedEmail, setEditedEmail] = useState(currentUser.email);

  const handleSave = () => {
    setState((prev) => ({
      ...prev,
      currentUser: {
        ...prev.currentUser,
        name: editedName,
        email: editedEmail,
        bio: editedBio,
      },
      users: prev.users.map((user) =>
        user.id === currentUser.id
          ? { ...user, name: editedName, email: editedEmail, bio: editedBio }
          : user,
      ),
    }));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedName(currentUser.name);
    setEditedEmail(currentUser.email);
    setEditedBio(currentUser.bio || "");
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col gap-4 pb-4 mt-2">
      <h1 className="text-2xl font-bold">Profil</h1>

      {/* Profile Header */}
      <Card>
        <CardBody className="flex flex-col gap-4 p-4">
          <div className="flex items-start gap-4">
            <Avatar
              className="flex-shrink-0"
              name={currentUser.name}
              size="lg"
              src={currentUser.avatar}
            />
            <div className="flex-1 min-w-0">
              {isEditing ? (
                <div className="flex flex-col gap-3">
                  <Input
                    label="Name"
                    size="sm"
                    value={editedName}
                    onValueChange={setEditedName}
                  />
                  <Input
                    label="E-Mail"
                    size="sm"
                    type="email"
                    value={editedEmail}
                    onValueChange={setEditedEmail}
                  />
                  <Textarea
                    label="Bio"
                    minRows={2}
                    placeholder="Erzähle etwas über dich..."
                    size="sm"
                    value={editedBio}
                    onValueChange={setEditedBio}
                  />
                </div>
              ) : (
                <>
                  <h1 className="text-xl font-bold truncate">
                    {currentUser.name}
                  </h1>
                  <p className="text-sm text-default-500 truncate">
                    {currentUser.email}
                  </p>
                  {currentUser.bio && (
                    <p className="text-sm mt-2">{currentUser.bio}</p>
                  )}
                </>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            {isEditing ? (
              <>
                <Button
                  className="flex-1"
                  color="primary"
                  size="sm"
                  onPress={handleSave}
                >
                  Speichern
                </Button>
                <Button
                  className="flex-1"
                  size="sm"
                  variant="flat"
                  onPress={handleCancel}
                >
                  Abbrechen
                </Button>
              </>
            ) : (
              <Button
                className="w-full"
                size="sm"
                variant="flat"
                onPress={() => setIsEditing(true)}
              >
                Profil bearbeiten
              </Button>
            )}
          </div>
        </CardBody>
      </Card>

      {/* Statistics */}
      <Card>
        <CardHeader className="px-4 pt-4 pb-2">
          <h2 className="text-lg font-semibold">Statistiken</h2>
        </CardHeader>
        <CardBody className="px-4 pb-4 pt-0">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col items-center p-3 bg-default-100 rounded-lg">
              <span className="text-2xl font-bold text-primary">
                {userGroups.length}
              </span>
              <span className="text-xs text-default-500 text-center">
                Gruppen
              </span>
            </div>
            <div className="flex flex-col items-center p-3 bg-default-100 rounded-lg">
              <span className="text-2xl font-bold text-success">
                {userActivitiesCompleted.length}
              </span>
              <span className="text-xs text-default-500 text-center">
                Besuche
              </span>
            </div>
            <div className="flex flex-col items-center p-3 bg-default-100 rounded-lg">
              <span className="text-2xl font-bold text-warning">
                {userActivitiesPlanned.length}
              </span>
              <span className="text-xs text-default-500 text-center">
                Geplant
              </span>
            </div>
            <div className="flex flex-col items-center p-3 bg-default-100 rounded-lg">
              <span className="text-2xl font-bold text-secondary">
                {totalPhotos}
              </span>
              <span className="text-xs text-default-500 text-center">
                Fotos
              </span>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Earned Badges */}
      {earnedBadges.length > 0 && (
        <Card>
          <CardHeader className="px-4 pt-4 pb-2">
            <h2 className="text-lg font-semibold">
              Abzeichen ({earnedBadges.length})
            </h2>
          </CardHeader>
          <CardBody className="px-4 pb-4 pt-0">
            <div className="grid grid-cols-2 gap-3">
              {earnedBadges.map((badge) => (
                <div
                  key={badge.id}
                  className="flex flex-col items-center p-3 bg-gradient-to-br from-warning-50 to-primary-50 dark:from-warning-900/20 dark:to-primary-900/20 rounded-lg border border-warning-200 dark:border-warning-800"
                >
                  <span className="text-3xl mb-1">{badge.icon}</span>
                  <span className="text-sm font-semibold text-center">
                    {badge.name}
                  </span>
                  <span className="text-xs text-default-500 text-center mt-1">
                    {badge.description}
                  </span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      )}

      {/* Locked Badges */}
      {lockedBadges.length > 0 && (
        <Card>
          <CardHeader className="px-4 pt-4 pb-2">
            <h2 className="text-lg font-semibold">Noch zu erreichen</h2>
          </CardHeader>
          <CardBody className="px-4 pb-4 pt-0">
            <div className="grid grid-cols-2 gap-3">
              {lockedBadges.map((badge) => (
                <div
                  key={badge.id}
                  className="flex flex-col items-center p-3 bg-default-100 rounded-lg opacity-60"
                >
                  <span className="text-3xl mb-1 grayscale">{badge.icon}</span>
                  <span className="text-sm font-semibold text-center">
                    {badge.name}
                  </span>
                  <span className="text-xs text-default-500 text-center mt-1">
                    {badge.description}
                  </span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      )}

      {/* My Groups */}
      <Card>
        <CardHeader className="px-4 pt-4 pb-2">
          <h2 className="text-lg font-semibold">
            Meine Gruppen ({userGroups.length})
          </h2>
        </CardHeader>
        <CardBody className="px-4 pb-4 pt-0">
          <div className="flex flex-col gap-2">
            {userGroups.length > 0 ? (
              userGroups.map((group) => (
                <div
                  key={group.id}
                  className="flex items-center gap-3 p-3 bg-default-50 rounded-lg"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold truncate">{group.name}</p>
                      {group.ownerId === currentUser.id && (
                        <Chip color="primary" size="sm" variant="flat">
                          Admin
                        </Chip>
                      )}
                    </div>
                    <p className="text-xs text-default-500">
                      {group.members.length} Mitglieder
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-default-500 text-center py-4">
                Du bist noch keiner Gruppe beigetreten.
              </p>
            )}
          </div>
        </CardBody>
      </Card>

      {/* Notification Link */}
      <div className="flex justify-center py-4">
        <Link href="/profile/notifications" size="sm" underline="hover">
          Benachrichtigungen
        </Link>
      </div>
    </div>
  );
}
