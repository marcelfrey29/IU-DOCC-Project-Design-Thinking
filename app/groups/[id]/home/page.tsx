"use client";

import { Card, CardBody } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { useParams } from "next/navigation";

import { useApp } from "@/contexts/app-context";

export default function GroupHomePage() {
  const { state } = useApp();
  const params = useParams();
  const groupId = params.id as string;

  const group = state.groups.find((g) => g.id === groupId);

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

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardBody>
          <h2 className="text-lg font-semibold mb-2">Über</h2>
          <p className="text-default-600">{group.description}</p>
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <h2 className="text-lg font-semibold mb-3">
            Mitglieder ({members.length})
          </h2>
          <div className="flex flex-col gap-2">
            {members.map((member) => (
              <div
                key={member.id}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-default-100"
              >
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary font-semibold">
                  {member.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{member.name}</p>
                  <p className="text-sm text-default-500">{member.email}</p>
                </div>
                {member.id === group.ownerId && (
                  <Chip size="sm" color="primary" variant="flat">
                    Besitzer
                  </Chip>
                )}
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
