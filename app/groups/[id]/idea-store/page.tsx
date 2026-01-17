"use client";

import {
  HeartFilledIcon,
  HeartIcon,
  PlusCircleIcon,
  TrashIcon,
} from "@/components/icons";
import { useApp } from "@/contexts/app-context";
import { Attraction, Idea } from "@/types/app";
import { Avatar } from "@heroui/avatar";
import { Button } from "@heroui/button";
import { Card, CardBody, CardFooter, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Image } from "@heroui/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo } from "react";

export default function IdeaStorePage() {
  const { state, setState } = useApp();
  const params = useParams();
  const groupId = params.id as string;

  const group = state.groups.find((g) => g.id === groupId);

  // Get ideas for this group
  const groupIdeas = useMemo(
    () =>
      state.ideas
        .filter((idea) => idea.groupId === groupId)
        .sort((a, b) => b.votes.length - a.votes.length), // Sort by votes descending
    [state.ideas, groupId],
  );

  if (!group) {
    return (
      <div className="flex flex-col gap-4">
        <p className="text-default-500">
          Gruppeninformationen können nicht geladen werden.
        </p>
      </div>
    );
  }

  const toggleVote = (ideaId: string) => {
    setState((prev) => {
      const ideas = prev.ideas.map((idea) => {
        if (idea.id === ideaId) {
          const hasVoted = idea.votes.includes(prev.currentUser.id);
          return {
            ...idea,
            votes: hasVoted
              ? idea.votes.filter((id) => id !== prev.currentUser.id)
              : [...idea.votes, prev.currentUser.id],
          };
        }
        return idea;
      });
      return { ...prev, ideas };
    });
  };

  const deleteIdea = (ideaId: string) => {
    setState((prev) => ({
      ...prev,
      ideas: prev.ideas.filter((idea) => idea.id !== ideaId),
    }));
  };

  const getIdeaDetails = (idea: Idea) => {
    if (idea.attractionId) {
      const attraction = state.attractions.find(
        (a) => a.id === idea.attractionId,
      );
      return {
        name: attraction?.name || "Unbekannte Aktivität",
        description: attraction?.description || "",
        category: attraction?.category || "",
        location: attraction?.location || "",
        image: attraction?.images[0],
        attraction,
      };
    }
    return {
      name: idea.customName || "Unbenannte Idee",
      description: idea.customDescription || "",
      category: idea.customCategory || "",
      location: idea.customRegion || "",
      image: undefined,
      attraction: undefined,
    };
  };

  return (
    <div className="flex flex-col gap-4 pb-4">
      <div className="flex justify-between items-center">
        <p className="text-default-600">
          {groupIdeas.length === 0
            ? "Noch keine Ideen vorhanden"
            : `${groupIdeas.length} ${groupIdeas.length === 1 ? "Idee" : "Ideen"}`}
        </p>
        <Button
          as={Link}
          color="primary"
          href={`/groups/${groupId}/idea-store/new`}
          startContent={<PlusCircleIcon size={20} />}
        >
          Neue Idee
        </Button>
      </div>

      {groupIdeas.length === 0 ? (
        <Card>
          <CardBody>
            <p className="text-default-500 text-center py-8">
              Füge deine erste Idee hinzu oder wähle eine Aktivität aus dem
              Katalog.
            </p>
          </CardBody>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {groupIdeas.map((idea) => {
            const details = getIdeaDetails(idea);
            const hasVoted = idea.votes.includes(state.currentUser.id);
            const voters = state.users.filter((user) =>
              idea.votes.includes(user.id),
            );

            return (
              <Card key={idea.id} className="w-full">
                {details.image && (
                  <CardHeader className="p-0">
                    {details.attraction ? (
                      <Link
                        className="w-full"
                        href={`/activities/${details.attraction.id}`}
                      >
                        <Image
                          alt={details.name}
                          className="object-cover w-full"
                          src={details.image}
                        />
                      </Link>
                    ) : (
                      <Image
                        alt={details.name}
                        className="object-cover w-full"
                        src={details.image}
                      />
                    )}
                  </CardHeader>
                )}
                <CardBody className="pb-2">
                  {details.attraction ? (
                    <Link href={`/activities/${details.attraction.id}`}>
                      <h3 className="text-lg font-semibold mb-1">
                        {details.name}
                      </h3>
                    </Link>
                  ) : (
                    <h3 className="text-lg font-semibold mb-1">
                      {details.name}
                    </h3>
                  )}
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    {details.category && (
                      <Chip size="sm" variant="flat">
                        {details.category}
                      </Chip>
                    )}
                    {details.location && (
                      <span className="text-sm text-default-500">
                        {details.location}
                      </span>
                    )}
                  </div>
                  {details.description && (
                    <p className="text-sm text-default-600 line-clamp-2 mb-2">
                      {details.description}
                    </p>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <Button
                      isIconOnly
                      color={hasVoted ? "danger" : "default"}
                      size="sm"
                      variant="light"
                      onPress={() => toggleVote(idea.id)}
                    >
                      {hasVoted ? (
                        <HeartFilledIcon size={20} />
                      ) : (
                        <HeartIcon size={20} />
                      )}
                    </Button>
                    <span className="text-sm font-medium">
                      {idea.votes.length}
                    </span>
                    {voters.length > 0 && (
                      <div className="flex -space-x-2 ml-1">
                        {voters.slice(0, 3).map((voter) => (
                          <Avatar
                            key={voter.id}
                            className="w-6 h-6 text-tiny ring-2 ring-background"
                            name={voter.name}
                            size="sm"
                            src={voter.avatar}
                          />
                        ))}
                        {voters.length > 3 && (
                          <div className="w-6 h-6 rounded-full bg-default-200 flex items-center justify-center text-tiny ring-2 ring-background">
                            +{voters.length - 3}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </CardBody>
                <CardFooter className="pt-0 flex justify-end">
                  <Button
                    isIconOnly
                    color="danger"
                    size="sm"
                    variant="light"
                    onPress={() => deleteIdea(idea.id)}
                  >
                    <TrashIcon size={20} />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
