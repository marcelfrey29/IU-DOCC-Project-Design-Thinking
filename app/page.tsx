"use client";

import { useApp } from "@/contexts/app-context";
import { Button } from "@heroui/button";
import { Card, CardBody, CardFooter, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Image } from "@heroui/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";

export default function Home() {
  const { state } = useApp();
  const router = useRouter();

  // Get next event across all groups
  const nextEvent = useMemo(() => {
    const now = new Date();
    const upcomingActivities = state.activities
      .filter(
        (activity) => activity.status === "planned" && activity.date > now,
      )
      .sort((a, b) => a.date.getTime() - b.date.getTime());

    if (upcomingActivities.length === 0) return null;

    const activity = upcomingActivities[0];
    const group = state.groups.find((g) => g.id === activity.groupId);
    const attraction = activity.attractionId
      ? state.attractions.find((a) => a.id === activity.attractionId)
      : null;

    return { activity, group, attraction };
  }, [state.activities, state.groups, state.attractions]);

  // Get 2 random recommended activities
  const recommendedActivities = useMemo(() => {
    const shuffled = [...state.attractions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 2);
  }, [state.attractions]);

  // Get most recent 2 posts from global feed
  const recentPosts = useMemo(() => {
    return state.posts
      .filter((post) => post.isPublic)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 2);
  }, [state.posts]);

  // Mock user achievements (in a real app, these would be calculated)
  const userAchievements = useMemo(() => {
    return [
      {
        id: "badge-1",
        name: "Erster Besuch",
        description: "Erstes Event abgeschlossen",
        icon: "🎉",
        earnedAt: new Date("2025-12-01"),
      },
      {
        id: "badge-2",
        name: "Gruppen-Guru",
        description: "Mitglied in 3 Gruppen",
        icon: "👥",
        earnedAt: new Date("2026-01-10"),
      },
    ];
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("de-DE", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const getPostAuthor = (userId: string) => {
    return state.users.find((u) => u.id === userId);
  };

  const getPostGroup = (groupId: string) => {
    return state.groups.find((g) => g.id === groupId);
  };

  return (
    <div className="flex flex-col gap-8 mt-4 mb-8">
      <div>
        <h1 className="text-2xl font-bold">
          Willkommen zurück, {state.currentUser.name.split(" ")[0]}!
        </h1>
        <p className="text-default-500">
          Dein persönlicher Überblick über alles, was gerade passiert.
        </p>
      </div>

      {/* Next Event Section */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xl font-semibold">Nächstes Event</h2>
          <Button
            as={Link}
            href="/groups"
            size="sm"
            variant="flat"
            color="primary"
          >
            Alle Gruppen
          </Button>
        </div>
        {nextEvent ? (
          <div className="p-[2px] rounded-2xl bg-gradient-to-br from-blue-500 via-purple-400 to-blue-600 shadow-md shadow-purple-300/40">
            <Card className="shadow-none bg-background">
              <CardBody className="gap-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="text-sm text-default-500 mb-1">
                      {nextEvent.group?.name}
                    </p>
                    <h3 className="text-lg font-semibold">
                      {nextEvent.attraction?.name ||
                        nextEvent.activity.customName}
                    </h3>
                    <p className="text-sm text-default-500 mt-1">
                      📅 {formatDate(nextEvent.activity.date)}
                    </p>
                  </div>
                  <Chip color="success" variant="flat" size="sm">
                    Geplant
                  </Chip>
                </div>
                {nextEvent.attraction && (
                  <p className="text-sm text-default-600 line-clamp-2">
                    {nextEvent.attraction.description}
                  </p>
                )}
                <Button
                  as={Link}
                  href={`/groups/${nextEvent.group?.id}/events/${nextEvent.activity.id}`}
                  color="primary"
                  variant="flat"
                  size="sm"
                  className="w-full"
                >
                  Details ansehen
                </Button>
              </CardBody>
            </Card>
          </div>
        ) : (
          <Card className="shadow-sm">
            <CardBody>
              <p className="text-default-500 text-center py-4">
                Keine anstehenden Events. Plane jetzt deinen nächsten Besuch!
              </p>
              <Button
                as={Link}
                href="/groups"
                color="primary"
                variant="flat"
                size="sm"
                className="w-full"
              >
                Gruppen entdecken
              </Button>
            </CardBody>
          </Card>
        )}
      </section>

      {/* Recommended Activities Section */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xl font-semibold">Empfohlene Aktivitäten</h2>
          <Button
            as={Link}
            href="/activities"
            size="sm"
            variant="flat"
            color="primary"
          >
            Alle anzeigen
          </Button>
        </div>
        <div className="flex flex-col gap-3">
          {recommendedActivities.map((activity) => (
            <Card
              key={activity.id}
              className="shadow-sm"
              isPressable
              onPress={() => router.push(`/activities/${activity.id}`)}
            >
              <CardBody className="p-0">
                <div className="flex gap-3">
                  <Image
                    src={activity.images[0]}
                    alt={activity.name}
                    className="w-24 h-24 object-cover rounded-l-lg"
                    radius="none"
                  />
                  <div className="flex-1 py-3 pr-3">
                    <h3 className="font-semibold text-sm mb-1">
                      {activity.name}
                    </h3>
                    <p className="text-xs text-default-500 line-clamp-2 mb-2">
                      {activity.description}
                    </p>
                    <div className="flex gap-2 flex-wrap">
                      <Chip size="sm" variant="flat">
                        {activity.category}
                      </Chip>
                      <Chip size="sm" variant="flat" color="warning">
                        ⭐ {activity.rating}
                      </Chip>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </section>

      {/* Recent Posts Section */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xl font-semibold">Neueste Beiträge</h2>
          <Button
            as={Link}
            href="/social-feed"
            size="sm"
            variant="flat"
            color="primary"
          >
            Alle anzeigen
          </Button>
        </div>
        <div className="flex flex-col gap-3">
          {recentPosts.length > 0 ? (
            recentPosts.map((post) => {
              const author = getPostAuthor(post.authorId);
              const group = getPostGroup(post.groupId);
              return (
                <Card key={post.id} className="shadow-sm">
                  <CardHeader className="flex gap-3 pb-2">
                    <div className="flex flex-col flex-1">
                      <p className="text-sm font-semibold">{author?.name}</p>
                      <p className="text-xs text-default-500">
                        {group?.name} · {formatDate(post.createdAt)}
                      </p>
                    </div>
                  </CardHeader>
                  <CardBody className="pt-0">
                    <p className="text-sm">{post.content}</p>
                  </CardBody>
                  <CardFooter className="pt-0">
                    <div className="flex gap-4 text-xs text-default-500">
                      <span>❤️ {post.likes.length}</span>
                    </div>
                  </CardFooter>
                </Card>
              );
            })
          ) : (
            <Card className="shadow-sm">
              <CardBody>
                <p className="text-default-500 text-center py-4">
                  Noch keine Beiträge vorhanden.
                </p>
              </CardBody>
            </Card>
          )}
        </div>
      </section>

      {/* User Achievements Section */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xl font-semibold">Deine Erfolge</h2>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {userAchievements.map((achievement) => (
            <div
              key={achievement.id}
              className="flex flex-col items-center p-3 bg-gradient-to-br from-warning-50 to-primary-50 dark:from-warning-900/20 dark:to-primary-900/20 rounded-lg border border-warning-200 dark:border-warning-800"
            >
              <span className="text-3xl mb-1">{achievement.icon}</span>
              <span className="text-xs font-semibold text-center">
                {achievement.name}
              </span>
            </div>
          ))}
          <Button
            as={Link}
            href="/profile"
            className="flex flex-col items-center p-3 h-auto min-h-[100px] bg-default-100"
            variant="flat"
          >
            <span className="text-2xl mb-1">→</span>
            <span className="text-xs font-semibold text-center">
              Alle ansehen
            </span>
          </Button>
        </div>
      </section>
    </div>
  );
}
