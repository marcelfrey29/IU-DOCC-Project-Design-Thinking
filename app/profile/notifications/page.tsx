"use client";

import { Alert } from "@heroui/alert";
import { Button } from "@heroui/button";
import { Divider } from "@heroui/divider";
import { useRouter } from "next/navigation";

import { useApp } from "@/contexts/app-context";

export default function NotificationsPage() {
    const { state } = useApp();
    const { currentUser, groups, activities, attractions } = state;
    const router = useRouter();

    // Get some sample data for notifications
    const userGroups = groups.filter((group) =>
        group.members.includes(currentUser.id),
    );
    const sampleGroup = userGroups[0];
    const sampleGroup2 = userGroups[1];
    const sampleAttraction = attractions[0];
    const sampleAttraction2 = attractions[2];
    const upcomingActivity = activities.find(
        (a) =>
            a.status === "planned" &&
            a.attendees.includes(currentUser.id) &&
            a.date > new Date(),
    );

    // Calculate if user has earned a new badge (for demo purposes)
    const userActivitiesCompleted = activities.filter(
        (activity) =>
            activity.status === "completed" &&
            activity.attendees.includes(currentUser.id),
    );

    return (
        <div className="flex flex-col gap-6 pb-4">
            {/* Header */}
            <div className="flex items-center gap-3">
                <Button
                    isIconOnly
                    size="sm"
                    variant="light"
                    onPress={() => router.back()}
                >
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 19l-7-7 7-7"
                        />
                    </svg>
                </Button>
                <h1 className="text-2xl font-bold">Benachrichtigungen</h1>
            </div>

            {/* Motivational Notifications */}
            <div className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold">Motivationen</h2>
                <p>Motivation weil man sich schon lange nicht mehr gesehen hat:</p>
                <div className="flex flex-col gap-3">
                    {sampleGroup && (
                        <Alert
                            hideIcon
                            color="primary"
                            description={`Meldet euch wieder und plant eure nächste gemeinsame Aktivität.`}
                            title={`Du hast deine Freunde von "${sampleGroup.name}" schon eine Weile nicht mehr gesehen.`}
                            variant="faded"
                        />
                    )}

                    {sampleGroup && (
                        <Alert
                            hideIcon
                            color="primary"
                            description="Schlagt gemeinsam neue Orte vor und stimmt über eure Favoriten ab."
                            title={`Schon eine Weile her, dass ${sampleGroup.name} ein Treffen hatte.`}
                            variant="faded"
                        />
                    )}

                </div>
                <p>Motivation basierend auf vergangenen Treffen:</p>
                <div className="flex flex-col gap-3">
                    {sampleAttraction && (
                        <Alert
                            hideIcon
                            color="primary"
                            description="Es ist Zeit für das nächste Abenteuer. Beginne mit der Planung!"
                            title={`Erinnerst du dich an deinen Ausflug nach ${sampleAttraction.location} vor drei Monaten?`}
                            variant="faded"
                        />
                    )}
                </div>

                <p>Weitere Motivation:</p>
                <div className="flex flex-col gap-3">
                    {sampleAttraction && (
                        <Alert
                            hideIcon
                            color="primary"
                            description={`Schau dir ${sampleAttraction.name} in ${sampleAttraction.location} an.`}
                            title="Neue Attraktion in deiner Nähe hinzugefügt!"
                            variant="faded"
                        />
                    )}
                    {sampleGroup2 && (
                        <Alert
                            hideIcon
                            color="primary"
                            description={`Perfektes Wetter für Outdoor-Aktivitäten. Schlagt eine neue Idee vor!`}
                            title={`Das Wetter wird nächste Woche schön. Plant eine Outdoor-Aktivität mit ${sampleGroup2.name}.`}
                            variant="faded"
                        />
                    )}
                    <Alert
                        hideIcon
                        color="primary"
                        description="Lade Bilder von euren letzten Abenteuern hoch und teile die Erinnerungen."
                        title="Du hast schon eine Weile keine Fotos mehr geteilt."
                        variant="faded"
                    />
                </div>
            </div>

            <Divider />

            {/* General App Notifications */}
            <div className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold">Neuigkeiten</h2>
                <div className="flex flex-col gap-3">
                    {sampleGroup2 && (
                        <Alert
                            hideIcon
                            color="primary"
                            description="Sag hallo und lernt euch kennen!"
                            title={`${state.users.find((u) => u.id !== currentUser.id && sampleGroup2.members.includes(u.id))?.name} ist ${sampleGroup2.name} beigetreten.`}
                            variant="faded"
                        />
                    )}
                    {sampleAttraction2 && (
                        <Alert
                            hideIcon
                            color="primary"
                            description="Schließt euch ihnen an und macht es zu einem Gruppenerlebnis!"
                            title={`Jemand aus deiner Gruppe möchte ${sampleAttraction2.name} besuchen.`}
                            variant="faded"
                        />
                    )}
                    {sampleGroup && (
                        <Alert
                            hideIcon
                            color="primary"
                            description="Sieh dir an, was die anderen denken."
                            title={`${state.users.find((u) => u.id !== currentUser.id)?.name} hat für deinen Vorschlag abgestimmt.`}
                            variant="faded"
                        />
                    )}
                    {sampleGroup && (
                        <Alert
                            hideIcon
                            color="primary"
                            description="Prüfe die Details und bestätige deine Teilnahme."
                            title={`${state.users.find((u) => u.id === sampleGroup.ownerId)?.name} hat ein neues Treffen geplant.`}
                            variant="faded"
                        />
                    )}
                    {upcomingActivity && (
                        <Alert
                            hideIcon
                            color="warning"
                            description="Vergesst nicht, pünktlich zu sein!"
                            title={`Dein Ausflug nach ${attractions.find((a) => a.id === upcomingActivity.attractionId)?.location || "eurem Ziel"} beginnt in 1 Stunde.`}
                            variant="faded"
                        />
                    )}
                    {userActivitiesCompleted.length >= 5 && (
                        <Alert
                            hideIcon
                            color="success"
                            description="Du hast fünf verschiedene Orte mit deinen Gruppen besucht! 🎉"
                            title="Glückwunsch: Du bist ein Entdecker!"
                            variant="faded"
                        />
                    )}
                    <Alert
                        hideIcon
                        color="success"
                        description="Du hast das Abzeichen 'Erster Beitritt' verdient! Sieh dir dein Profil an."
                        title="Neues Abzeichen freigeschaltet! 🏆"
                        variant="faded"
                    />
                </div>
            </div>
        </div>
    );
}
