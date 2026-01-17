"use client";

import {
  Activity,
  Attraction,
  Group,
  Idea,
  User,
  UserStats,
} from "@/types/app";
import React, { createContext, ReactNode, useContext, useState } from "react";

interface AppState {
  currentUser: User;
  users: User[];
  groups: Group[];
  attractions: Attraction[];
  ideas: Idea[];
  activities: Activity[];
  userStats: Map<string, UserStats>;
  favoriteAttractions: string[]; // IDs of favorited attractions
}

interface AppContextType {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Initialize with mock data
const initialState: AppState = {
  currentUser: {
    id: "user-1",
    name: "Alex Rivers",
    email: "alex@example.com",
    avatar: "",
    bio: "Urban explorer and digital native who loves discovering new places",
  },
  users: [
    {
      id: "user-1",
      name: "Alex Rivers",
      email: "alex@example.com",
      avatar: "",
    },
    {
      id: "user-2",
      name: "Emily Carter",
      email: "emily@example.com",
      avatar: "",
    },
    {
      id: "user-3",
      name: "Katie Miller",
      email: "katie@example.com",
      avatar: "",
    },
    {
      id: "user-4",
      name: "Max Müller",
      email: "max@example.com",
      avatar: "",
    },
    {
      id: "user-5",
      name: "Sophie Schmidt",
      email: "sophie@example.com",
      avatar: "",
    },
    {
      id: "user-6",
      name: "Lukas Weber",
      email: "lukas@example.com",
      avatar: "",
    },
    {
      id: "user-7",
      name: "Anna Fischer",
      email: "anna@example.com",
      avatar: "",
    },
  ],
  groups: [
    {
      id: "group-1",
      name: "Adventure Seekers",
      description: "Group for thrill-seekers and outdoor enthusiasts",
      type: "adventure",
      members: ["user-1", "user-2", "user-4", "user-5"],
      createdAt: new Date("2025-10-15"),
      ownerId: "user-1",
      nextEventDate: new Date("2026-02-01"),
    },
    {
      id: "group-2",
      name: "Culture Club",
      description: "Exploring museums, theaters, and cultural events together",
      type: "culture",
      members: ["user-1", "user-3", "user-6"],
      createdAt: new Date("2025-11-20"),
      ownerId: "user-3",
      nextEventDate: new Date("2026-01-25"),
    },
    {
      id: "group-3",
      name: "Weekend Warriors",
      description: "Making the most of our weekends with fun activities",
      type: "social",
      members: ["user-1", "user-2", "user-4", "user-5", "user-6", "user-7"],
      createdAt: new Date("2025-09-05"),
      ownerId: "user-1",
      nextEventDate: new Date("2026-01-18"),
    },
  ],
  attractions: [
    {
      id: "attr-1",
      name: "Europa-Park Rust",
      description:
        "Deutschlands größter Freizeitpark mit über 100 Attraktionen und Shows. Perfekt für Gruppen, die einen aufregenden Tag erleben möchten.",
      category: "Freizeitpark",
      location: "Rust, Baden-Württemberg",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%23f97316'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EEuropa-Park%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.9,
      priceRange: "$$$",
      operatingHours: "9:00 - 18:00 Uhr",
      features: ["Outdoor", "Gruppenfreundlich", "Achterbahnen"],
    },
    {
      id: "attr-2",
      name: "Deutsches Museum München",
      description:
        "Das weltweit größte Wissenschafts- und Technikmuseum mit faszinierenden Ausstellungen aus allen Bereichen der Naturwissenschaft.",
      category: "Museum",
      location: "München, Bayern",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%236366f1'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EDeutsches Museum%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.7,
      priceRange: "$",
      operatingHours: "9:00 - 17:00 Uhr",
      features: ["Indoor", "Bildung", "Alle Altersgruppen"],
    },
    {
      id: "attr-3",
      name: "Kölner Zoo",
      description:
        "Einer der ältesten Zoos Deutschlands mit über 10.000 Tieren aus allen Kontinenten in naturnahen Gehegen.",
      category: "Zoo",
      location: "Köln, Nordrhein-Westfalen",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%2310b981'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EK%C3%B6lner Zoo%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.6,
      priceRange: "$$",
      operatingHours: "9:00 - 18:00 Uhr",
      features: ["Outdoor", "Familienfreundlich", "Bildung"],
    },
    {
      id: "attr-4",
      name: "Miniatur Wunderland Hamburg",
      description:
        "Die größte Modelleisenbahnanlage der Welt mit detailreichen Landschaften und Städten. Ein Muss für jeden Hamburg-Besucher.",
      category: "Museum",
      location: "Hamburg",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%23ec4899'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EMiniatur Wunderland%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.9,
      priceRange: "$$",
      operatingHours: "9:00 - 21:00 Uhr",
      features: ["Indoor", "Familienfreundlich", "Faszinierend"],
    },
    {
      id: "attr-5",
      name: "Escape Room Berlin",
      description:
        "Spannende Escape Rooms mit verschiedenen Themen. Perfekt für Teambuilding und Gruppenevents.",
      category: "Entertainment",
      location: "Berlin",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%238b5cf6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EEscape Room%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.8,
      priceRange: "$$",
      operatingHours: "10:00 - 22:00 Uhr",
      features: ["Indoor", "Gruppenfreundlich", "Rätselspaß"],
    },
    {
      id: "attr-6",
      name: "Kletterhalle Frankfurt",
      description:
        "Moderne Kletterhalle mit Routen für alle Schwierigkeitsgrade. Ideal für Gruppensessions und Anfänger.",
      category: "Sport",
      location: "Frankfurt am Main, Hessen",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%23f59e0b'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EKletterhalle%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.5,
      priceRange: "$$",
      operatingHours: "8:00 - 23:00 Uhr",
      features: ["Indoor", "Fitness", "Gruppenfreundlich"],
    },
    {
      id: "attr-7",
      name: "Phantasialand Brühl",
      description:
        "Freizeitpark mit spektakulären Achterbahnen und themenbereichen. Ein unvergessliches Gruppenerlebnis.",
      category: "Freizeitpark",
      location: "Brühl, Nordrhein-Westfalen",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%2314b8a6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EPhanasialand%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.8,
      priceRange: "$$$",
      operatingHours: "9:00 - 20:00 Uhr",
      features: ["Outdoor", "Adrenalin", "Shows"],
    },
    {
      id: "attr-8",
      name: "Brauereiführung München",
      description:
        "Besuch traditioneller Münchner Brauereien mit Verkostung. Erfahren Sie alles über die Braukunst.",
      category: "Essen & Kultur",
      location: "München, Bayern",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%23ef4444'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EBrauereitour%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.7,
      priceRange: "$$",
      operatingHours: "14:00 - 20:00 Uhr",
      features: ["Indoor", "Essen & Trinken", "18+"],
    },
    {
      id: "attr-9",
      name: "Berliner Philharmonie",
      description:
        "Weltbekanntes Konzerthaus mit exzellenter Akustik. Erleben Sie klassische Musik auf höchstem Niveau.",
      category: "Kultur",
      location: "Berlin",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%23a855f7'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EPhilharmonie%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.9,
      priceRange: "$$$",
      operatingHours: "Variiert je nach Veranstaltung",
      features: ["Indoor", "Musik", "Elegant"],
    },
    {
      id: "attr-10",
      name: "Spreewald Kanutour",
      description:
        "Paddeln Sie durch die malerischen Kanäle des Spreewaldes. Naturerlebnis mit Führung und Ausrüstung.",
      category: "Sport",
      location: "Spreewald, Brandenburg",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%2306b6d4'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EKanutour%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.8,
      priceRange: "$$",
      operatingHours: "9:00 - 18:00 Uhr",
      features: ["Outdoor", "Wassersport", "Geführt"],
    },
    {
      id: "attr-11",
      name: "Neuschwanstein Schloss",
      description:
        "Das märchenhafte Schloss König Ludwigs II. Geführte Touren durch die prachtvollen Räume.",
      category: "Kultur",
      location: "Schwangau, Bayern",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%23818cf8'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3ENeuschwanstein%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.9,
      priceRange: "$$",
      operatingHours: "9:00 - 18:00 Uhr",
      features: ["Outdoor", "Geschichte", "Fotogen"],
    },
    {
      id: "attr-12",
      name: "Heide Park Resort",
      description:
        "Norddeutschlands größter Freizeitpark mit aufregenden Achterbahnen und Shows für die ganze Gruppe.",
      category: "Freizeitpark",
      location: "Soltau, Niedersachsen",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%23f472b6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EHeide Park%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.6,
      priceRange: "$$$",
      operatingHours: "10:00 - 18:00 Uhr",
      features: ["Outdoor", "Familienfreundlich", "Adrenalin"],
    },
    {
      id: "attr-13",
      name: "Tropical Islands",
      description:
        "Europas größte tropische Urlaubswelt unter einer Kuppel. Strand, Pool und Spaß bei jedem Wetter.",
      category: "Wellness",
      location: "Krausnick, Brandenburg",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%2334d399'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3ETropical Islands%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.5,
      priceRange: "$$$",
      operatingHours: "24 Stunden",
      features: ["Indoor", "Wellness", "Wasserpark"],
    },
    {
      id: "attr-14",
      name: "Hamburger Kunsthalle",
      description:
        "Eines der bedeutendsten Kunstmuseen Deutschlands mit Werken vom Mittelalter bis zur Moderne.",
      category: "Museum",
      location: "Hamburg",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%239333ea'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EKunsthalle%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.7,
      priceRange: "$",
      operatingHours: "10:00 - 18:00 Uhr",
      features: ["Indoor", "Kunst", "Bildung"],
    },
    {
      id: "attr-15",
      name: "Alpenrundflug",
      description:
        "Spektakulärer Rundflug über die bayerischen Alpen. Unvergessliche Ausblicke und Fotomöglichkeiten.",
      category: "Sport",
      location: "Garmisch-Partenkirchen, Bayern",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%2360a5fa'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EAlpenrundflug%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.9,
      priceRange: "$$$",
      operatingHours: "9:00 - 17:00 Uhr",
      features: ["Outdoor", "Abenteuer", "Fotogen"],
    },
    {
      id: "attr-16",
      name: "Schwarzlicht Minigolf Köln",
      description:
        "3D-Minigolf in leuchtenden Farbwelten unter Schwarzlicht. Spaß für Gruppen jeden Alters.",
      category: "Entertainment",
      location: "Köln, Nordrhein-Westfalen",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%23fb923c'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3ESchwarzlicht Minigolf%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.6,
      priceRange: "$",
      operatingHours: "10:00 - 22:00 Uhr",
      features: ["Indoor", "Spaß", "Gruppenfreundlich"],
    },
    {
      id: "attr-17",
      name: "Berliner Unterwelten Tour",
      description:
        "Faszinierende Führung durch unterirdische Bunker und Tunnel aus dem Zweiten Weltkrieg.",
      category: "Kultur",
      location: "Berlin",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%236b7280'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EUnterwelten Tour%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.8,
      priceRange: "$",
      operatingHours: "10:00 - 16:00 Uhr",
      features: ["Indoor", "Geschichte", "Geführt"],
    },
    {
      id: "attr-18",
      name: "Rheinfall Schifffahrt",
      description:
        "Bootsfahrt zum größten Wasserfall Europas. Erleben Sie die Naturgewalt hautnah.",
      category: "Sport",
      location: "Schaffhausen (nahe deutsche Grenze)",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%2322d3ee'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3ERheinfall%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.7,
      priceRange: "$$",
      operatingHours: "9:00 - 17:00 Uhr",
      features: ["Outdoor", "Natur", "Bootsfahrt"],
    },
    {
      id: "attr-19",
      name: "Ski- und Rodel Gut Winterberg",
      description:
        "Wintersportparadies mit Skifahren, Snowboarden und Rodeln. Perfekt für Gruppenausflüge im Winter.",
      category: "Sport",
      location: "Winterberg, Nordrhein-Westfalen",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%23e0f2fe'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EWintersport%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.5,
      priceRange: "$$",
      operatingHours: "9:00 - 16:30 Uhr",
      features: ["Outdoor", "Winter", "Sport"],
    },
    {
      id: "attr-20",
      name: "Sea Life München",
      description:
        "Aquarium mit über 3.000 Meeresbewohnern. Interaktive Führungen und Berührungsbecken.",
      category: "Zoo",
      location: "München, Bayern",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%230ea5e9'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3ESea Life%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.4,
      priceRange: "$$",
      operatingHours: "10:00 - 17:00 Uhr",
      features: ["Indoor", "Familienfreundlich", "Bildung"],
    },
  ],
  ideas: [
    // Custom idea 1 for Adventure Seekers
    {
      id: "idea-custom-1",
      groupId: "group-1",
      customName: "Hochseilgarten Schwarzwald",
      customDescription:
        "Ein aufregender Tag im Hochseilgarten mit verschiedenen Parcours in unterschiedlichen Höhen und Schwierigkeitsgraden.",
      customCategory: "Sport",
      customRegion: "Schwarzwald, Baden-Württemberg",
      suggestedBy: "user-2",
      votes: ["user-1", "user-2", "user-4"],
      comments: [],
      createdAt: new Date("2026-01-10"),
      status: "suggested" as const,
    },
    // Custom idea 2 for Adventure Seekers
    {
      id: "idea-custom-2",
      groupId: "group-1",
      customName: "Rafting auf der Isar",
      customDescription:
        "Wildwasser-Rafting Tour auf der Isar. Perfekt für Adrenalin-Junkies und Teambuilding.",
      customCategory: "Sport",
      customRegion: "Bayern",
      suggestedBy: "user-1",
      votes: ["user-1", "user-5"],
      comments: [],
      createdAt: new Date("2026-01-12"),
      status: "suggested" as const,
    },
    // Custom idea 3 for Adventure Seekers
    {
      id: "idea-custom-3",
      groupId: "group-1",
      customName: "Nachtwanderung Pfälzer Wald",
      customDescription:
        "Geführte Nachtwanderung durch den Pfälzer Wald mit Lagerfeuer und Sternenbeobachtung.",
      customCategory: "Sport",
      customRegion: "Pfälzerwald, Rheinland-Pfalz",
      suggestedBy: "user-4",
      votes: ["user-4"],
      comments: [],
      createdAt: new Date("2026-01-15"),
      status: "suggested" as const,
    },
    // Catalog idea 1 for Adventure Seekers - Europa-Park
    {
      id: "idea-catalog-1",
      groupId: "group-1",
      attractionId: "attr-1",
      suggestedBy: "user-5",
      votes: ["user-1", "user-2", "user-5"],
      comments: [],
      createdAt: new Date("2026-01-14"),
      status: "suggested" as const,
    },
    // Catalog idea 2 for Adventure Seekers - Kletterhalle Frankfurt
    {
      id: "idea-catalog-2",
      groupId: "group-1",
      attractionId: "attr-6",
      suggestedBy: "user-2",
      votes: ["user-2", "user-4"],
      comments: [],
      createdAt: new Date("2026-01-16"),
      status: "suggested" as const,
    },
  ],
  activities: [],
  userStats: new Map(),
  favoriteAttractions: [],
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);

  return (
    <AppContext.Provider value={{ state, setState }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
