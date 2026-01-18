"use client";

import { Avatar, AvatarGroup } from "@heroui/avatar";
import { Button } from "@heroui/button";
import { Card, CardBody, CardFooter, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import Link from "next/link";
import { useMemo } from "react";

import { HeartFilledIcon, HeartIcon, LocationIcon } from "@/components/icons";
import { useApp } from "@/contexts/app-context";
import { Post } from "@/types/app";

export default function SocialFeedPage() {
  const { state, setState } = useApp();

  // Get all public posts sorted by creation date (newest first)
  const publicPosts = useMemo(() => {
    return state.posts
      .filter((post) => post.isPublic)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }, [state.posts]);

  const handleLike = (post: Post) => {
    setState((prevState) => {
      const updatedPosts = prevState.posts.map((p) => {
        if (p.id === post.id) {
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

  const getAuthor = (authorId: string) => {
    return state.users.find((u) => u.id === authorId);
  };

  const getGroup = (groupId: string) => {
    return state.groups.find((g) => g.id === groupId);
  };

  const getActivity = (activityId?: string) => {
    if (!activityId) return null;
    return state.activities.find((a) => a.id === activityId);
  };

  const getAttraction = (attractionId?: string) => {
    if (!attractionId) return null;
    return state.attractions.find((a) => a.id === attractionId);
  };

  const formatDate = (date: Date) => {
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
      year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
    });
  };

  return (
    <div className="flex flex-col mt-2">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold mb-1">Social Feed</h1>
      </div>

      <p className="text-default-500 text-sm mb-2">
        Entdecke öffentliche Beiträge von allen Gruppen
      </p>

      {publicPosts.length === 0 ? (
        <Card>
          <CardBody>
            <p className="text-center text-default-500">
              Noch keine öffentlichen Beiträge vorhanden.
            </p>
          </CardBody>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {publicPosts.map((post) => {
            const author = getAuthor(post.authorId);
            const group = getGroup(post.groupId);
            const activity = getActivity(post.activityId);
            const attraction = activity?.attractionId
              ? getAttraction(activity.attractionId)
              : null;
            const isLiked = post.likes.includes(state.currentUser.id);
            const likedUsers = state.users.filter((u) =>
              post.likes.includes(u.id),
            );

            return (
              <Card key={post.id}>
                <CardHeader className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary font-semibold">
                    {author?.name.charAt(0)}
                  </div>
                  <div className="flex flex-col flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{author?.name}</p>
                      {group && (
                        <Link href={`/groups/${group.id}/home`}>
                          <Chip size="sm" variant="flat" color="primary">
                            {group.name}
                          </Chip>
                        </Link>
                      )}
                    </div>
                    <p className="text-xs text-default-500">
                      {formatDate(post.createdAt)}
                    </p>
                  </div>
                </CardHeader>
                <CardBody className="py-3">
                  <p className="whitespace-pre-wrap">{post.content}</p>
                  {activity && (
                    <div className="mt-3 p-3 bg-default-100 rounded-lg">
                      <div className="flex items-start gap-2">
                        <LocationIcon className="w-4 h-4 mt-0.5 text-default-500 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">
                            {attraction?.name || activity.customName}
                          </p>
                          {attraction && (
                            <p className="text-xs text-default-500">
                              {attraction.location}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </CardBody>
                <CardFooter className="gap-3">
                  <Button
                    isIconOnly
                    variant="light"
                    size="sm"
                    onPress={() => handleLike(post)}
                  >
                    {isLiked ? (
                      <HeartFilledIcon className="text-danger" />
                    ) : (
                      <HeartIcon />
                    )}
                  </Button>
                  <div className="flex items-center gap-2">
                    {likedUsers.length > 0 && (
                      <>
                        <AvatarGroup size="sm" max={3}>
                          {likedUsers.map((user) => (
                            <Avatar
                              key={user.id}
                              name={user.name}
                              size="sm"
                              classNames={{
                                base: "bg-primary-100 text-primary",
                              }}
                            />
                          ))}
                        </AvatarGroup>
                        <p className="text-sm text-default-500">
                          {post.likes.length}{" "}
                          {post.likes.length === 1 ? "Like" : "Likes"}
                        </p>
                      </>
                    )}
                  </div>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
