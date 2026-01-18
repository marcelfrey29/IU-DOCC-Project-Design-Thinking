"use client";

import { Avatar, AvatarGroup } from "@heroui/avatar";
import { Button } from "@heroui/button";
import { Card, CardBody, CardFooter, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { useParams, useRouter } from "next/navigation";
import { useMemo } from "react";

import { HeartFilledIcon, HeartIcon, LocationIcon } from "@/components/icons";
import { useApp } from "@/contexts/app-context";
import { Post } from "@/types/app";

export default function GroupSocialFeedPage() {
  const { state, setState } = useApp();
  const params = useParams();
  const router = useRouter();
  const groupId = params.id as string;

  // Get the group
  const group = state.groups.find((g) => g.id === groupId);

  // Get all posts for this group sorted by creation date (newest first)
  const groupPosts = useMemo(() => {
    return state.posts
      .filter((post) => post.groupId === groupId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }, [state.posts, groupId]);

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

  const handleDelete = (postId: string) => {
    setState((prevState) => ({
      ...prevState,
      posts: prevState.posts.filter((p) => p.id !== postId),
    }));
  };

  const getAuthor = (authorId: string) => {
    return state.users.find((u) => u.id === authorId);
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

  if (!group) {
    return null;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Social Feed</h2>
        <Button
          color="primary"
          onPress={() => router.push(`/groups/${groupId}/social-feed/new`)}
        >
          Neuer Beitrag
        </Button>
      </div>

      {groupPosts.length === 0 ? (
        <Card>
          <CardBody>
            <p className="text-center text-default-500">
              Noch keine Beiträge in dieser Gruppe. Sei der Erste und teile
              etwas!
            </p>
          </CardBody>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {groupPosts.map((post) => {
            const author = getAuthor(post.authorId);
            const activity = getActivity(post.activityId);
            const attraction = activity?.attractionId
              ? getAttraction(activity.attractionId)
              : null;
            const isLiked = post.likes.includes(state.currentUser.id);
            const likedUsers = state.users.filter((u) =>
              post.likes.includes(u.id),
            );
            const canDelete = post.authorId === state.currentUser.id;

            return (
              <Card key={post.id}>
                <CardHeader className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary font-semibold">
                    {author?.name.charAt(0)}
                  </div>
                  <div className="flex flex-col flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{author?.name}</p>
                      {!post.isPublic && (
                        <Chip size="sm" variant="flat" color="default">
                          Privat
                        </Chip>
                      )}
                      {post.isPublic && (
                        <Chip size="sm" variant="flat" color="success">
                          Öffentlich
                        </Chip>
                      )}
                    </div>
                    <p className="text-xs text-default-500">
                      {formatDate(post.createdAt)}
                    </p>
                  </div>
                  {canDelete && (
                    <Button
                      isIconOnly
                      size="sm"
                      variant="light"
                      color="danger"
                      onPress={() => handleDelete(post.id)}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </Button>
                  )}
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
