"use client";

import { useApp } from "@/contexts/app-context";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import { addToast } from "@heroui/toast";
import { useState } from "react";

interface GroupSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  attractionId: string;
  attractionName: string;
}

export function GroupSelectionModal({
  isOpen,
  onClose,
  attractionId,
  attractionName,
}: GroupSelectionModalProps) {
  const { state, setState } = useApp();
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get groups where the current user is a member
  const userGroups = state.groups.filter((group) =>
    group.members.includes(state.currentUser.id),
  );

  const handleAdd = () => {
    if (!selectedGroupId) return;

    setIsSubmitting(true);

    const newIdea = {
      id: `idea-${crypto.randomUUID()}`,
      groupId: selectedGroupId,
      attractionId,
      suggestedBy: state.currentUser.id,
      votes: [],
      comments: [],
      createdAt: new Date(),
      status: "suggested" as const,
    };

    setState((prev) => ({
      ...prev,
      ideas: [...prev.ideas, newIdea],
    }));

    // Show success toast
    setTimeout(() => {
      setIsSubmitting(false);
      setSelectedGroupId(null);
      onClose();
      addToast({
        title: `"${attractionName}" wurde zu deiner Gruppe hinzugefügt!`,
        color: "success",
      });
    }, 300);
  };

  const handleClose = () => {
    setSelectedGroupId(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} placement="bottom" onClose={handleClose}>
      <ModalContent>
        <ModalHeader>Zu Gruppe hinzufügen</ModalHeader>
        <ModalBody>
          <p className="text-sm text-default-600 mb-3">
            Wähle eine Gruppe aus, zu der "{attractionName}" hinzugefügt werden
            soll:
          </p>
          {userGroups.length === 0 ? (
            <p className="text-sm text-default-500 text-center py-4">
              Du bist noch in keiner Gruppe. Erstelle zuerst eine Gruppe.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {userGroups.map((group) => (
                <button
                  key={group.id}
                  className={`p-3 rounded-lg border-2 transition-colors text-left ${
                    selectedGroupId === group.id
                      ? "border-primary bg-primary-50"
                      : "border-default-200 hover:border-default-300"
                  }`}
                  onClick={() => setSelectedGroupId(group.id)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{group.name}</p>
                      <p className="text-sm text-default-500">
                        {group.members.length}{" "}
                        {group.members.length === 1 ? "Mitglied" : "Mitglieder"}
                      </p>
                    </div>
                    <Chip size="sm" variant="flat">
                      {group.type}
                    </Chip>
                  </div>
                </button>
              ))}
            </div>
          )}
        </ModalBody>
        <ModalFooter>
          <Button variant="light" onPress={handleClose}>
            Abbrechen
          </Button>
          <Button
            color="primary"
            isDisabled={!selectedGroupId || userGroups.length === 0}
            isLoading={isSubmitting}
            onPress={handleAdd}
          >
            Hinzufügen
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
