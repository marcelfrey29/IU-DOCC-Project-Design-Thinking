"use client";

import { Card, CardBody, CardHeader } from "@heroui/card";
import { useParams } from "next/navigation";

import { useApp } from "@/contexts/app-context";
import { GroupBadge } from "@/types/app";

export default function GroupBadgesPage() {
  const { state } = useApp();
  const params = useParams();
  const groupId = params.id as string;

  const group = state.groups.find((g) => g.id === groupId);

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

  // Get group statistics
  const groupActivities = state.activities.filter(
    (activity) => activity.groupId === groupId,
  );
  const completedActivities = groupActivities.filter(
    (activity) => activity.status === "completed",
  );
  const plannedActivities = groupActivities.filter(
    (activity) => activity.status === "planned",
  );

  // Calculate total photos shared by group members
  const totalPhotos = groupActivities.reduce((count, activity) => {
    return count + activity.photos.length;
  }, 0);

  // Calculate days since group creation
  const daysSinceCreation = Math.floor(
    (Date.now() - group.createdAt.getTime()) / (1000 * 60 * 60 * 24),
  );

  // Calculate unique attractions visited
  const uniqueAttractions = new Set(
    completedActivities
      .filter((activity) => activity.attractionId)
      .map((activity) => activity.attractionId),
  ).size;

  // Calculate idea store usage
  const groupIdeas = state.ideas.filter((idea) => idea.groupId === groupId);

  // Check if all members have participated in at least one activity
  const activeMemberIds = new Set(
    completedActivities.flatMap((activity) => activity.attendees),
  );
  const allMembersActive = group.members.every((memberId) =>
    activeMemberIds.has(memberId),
  );

  // Define all possible group badges with criteria
  const allBadges: (GroupBadge & { checkEarned: () => boolean })[] = [
    // Simple badges (easy to earn)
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
      id: "memory-makers",
      name: "Erinnerungsschöpfer",
      description: "Teilt 5 Fotos als Gruppe",
      icon: "📸",
      earned: false,
      checkEarned: () => totalPhotos >= 5,
    },
    {
      id: "idea-collectors",
      name: "Ideensammler",
      description: "Sammelt 5 Ideen im Ideenspeicher",
      icon: "💡",
      earned: false,
      checkEarned: () => groupIdeas.length >= 5,
    },

    // Medium difficulty badges
    {
      id: "active-planners",
      name: "Aktive Planer",
      description: "Plant 5 gemeinsame Aktivitäten",
      icon: "📅",
      earned: false,
      checkEarned: () => groupActivities.length >= 5,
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
      id: "regulars",
      name: "Stammgäste",
      description: "Absolviert 10 gemeinsame Aktivitäten",
      icon: "🔄",
      earned: false,
      checkEarned: () => completedActivities.length >= 10,
    },
    {
      id: "photo-album",
      name: "Fotoalbum",
      description: "Sammelt 25 Gruppenfotos",
      icon: "📷",
      earned: false,
      checkEarned: () => totalPhotos >= 25,
    },
    {
      id: "team-spirit",
      name: "Teamgeist",
      description: "Alle Mitglieder waren bei mindestens einer Aktivität dabei",
      icon: "🤝",
      earned: false,
      checkEarned: () => allMembersActive && group.members.length >= 3,
    },

    // Challenging badges
    {
      id: "adventure-masters",
      name: "Abenteuermeister",
      description: "Absolviert 25 gemeinsame Aktivitäten",
      icon: "🏆",
      earned: false,
      checkEarned: () => completedActivities.length >= 25,
    },
    {
      id: "world-travelers",
      name: "Weltenbummler",
      description: "Besucht 15 verschiedene Attraktionen",
      icon: "🌍",
      earned: false,
      checkEarned: () => uniqueAttractions >= 15,
    },
    {
      id: "memory-archive",
      name: "Erinnerungsarchiv",
      description: "Sammelt 100 Gruppenfotos",
      icon: "🗂️",
      earned: false,
      checkEarned: () => totalPhotos >= 100,
    },
    {
      id: "veteran",
      name: "Veteranen",
      description: "Die Gruppe existiert seit einem Jahr",
      icon: "🎂",
      earned: false,
      checkEarned: () => daysSinceCreation >= 365,
    },
    {
      id: "mega-group",
      name: "Mega-Gruppe",
      description: "Die Gruppe hat 10 oder mehr Mitglieder",
      icon: "👨‍👩‍👧‍👦",
      earned: false,
      checkEarned: () => group.members.length >= 10,
    },
  ];

  // Calculate which badges are earned
  const badges = allBadges.map((badge) => {
    const isEarned = badge.checkEarned();
    return {
      id: badge.id,
      name: badge.name,
      description: badge.description,
      icon: badge.icon,
      earned: isEarned,
    };
  });

  const earnedBadges = badges.filter((badge) => badge.earned);
  const lockedBadges = badges.filter((badge) => !badge.earned);

  return (
    <div className="flex flex-col gap-4 pb-4">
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

      {/* No badges yet message */}
      {earnedBadges.length === 0 && (
        <Card>
          <CardBody className="text-center py-8">
            <p className="text-default-500">
              Eure Gruppe hat noch keine Abzeichen verdient.
            </p>
            <p className="text-sm text-default-400 mt-2">
              Plant gemeinsame Aktivitäten und sammelt Erinnerungen, um
              Abzeichen zu verdienen!
            </p>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
