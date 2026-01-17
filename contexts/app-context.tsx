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
  ],
  groups: [],
  attractions: [
    {
      id: "attr-1",
      name: "Adventure Park Seattle",
      description:
        "Experience thrilling zip lines, rock climbing, and aerial courses in the heart of Seattle. Perfect for groups looking for an adrenaline rush.",
      category: "Adventure",
      location: "Seattle, WA",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%23f97316'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EAdventure Park%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.8,
      priceRange: "$$",
      operatingHours: "9 AM - 6 PM",
      features: ["Outdoor", "Group Friendly", "Equipment Provided"],
    },
    {
      id: "attr-2",
      name: "Seattle Art Museum",
      description:
        "Explore world-class art collections featuring contemporary and traditional works from around the globe.",
      category: "Museum",
      location: "Seattle, WA",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%236366f1'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EArt Museum%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.6,
      priceRange: "$",
      operatingHours: "10 AM - 5 PM",
      features: ["Indoor", "Educational", "All Ages"],
    },
    {
      id: "attr-3",
      name: "Woodland Park Zoo",
      description:
        "Discover wildlife from around the world in naturalistic habitats. Great for families and animal lovers.",
      category: "Zoo",
      location: "Seattle, WA",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%2310b981'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EWoodland Zoo%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.7,
      priceRange: "$$",
      operatingHours: "9:30 AM - 6 PM",
      features: ["Outdoor", "Family Friendly", "Educational"],
    },
    {
      id: "attr-4",
      name: "Pike Place Market Tour",
      description:
        "Join a guided tour through Seattle's iconic public market. Sample local foods and discover hidden gems.",
      category: "Food & Culture",
      location: "Seattle, WA",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%23ec4899'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EPike Place Market%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.9,
      priceRange: "$",
      operatingHours: "9 AM - 6 PM",
      features: ["Outdoor", "Food", "Walking Tour"],
    },
    {
      id: "attr-5",
      name: "Escape Room Adventure",
      description:
        "Test your problem-solving skills in themed escape rooms. Perfect for team building and groups.",
      category: "Entertainment",
      location: "Seattle, WA",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%238b5cf6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EEscape Room%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.7,
      priceRange: "$$",
      operatingHours: "12 PM - 10 PM",
      features: ["Indoor", "Group Friendly", "Problem Solving"],
    },
    {
      id: "attr-6",
      name: "Portland Climbing Gym",
      description:
        "State-of-the-art climbing facility with routes for all skill levels. Great for group sessions.",
      category: "Adventure",
      location: "Portland, OR",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%23f59e0b'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EClimbing Gym%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.5,
      priceRange: "$$",
      operatingHours: "6 AM - 11 PM",
      features: ["Indoor", "Fitness", "Group Friendly"],
    },
    {
      id: "attr-7",
      name: "Science Center Discovery",
      description:
        "Interactive science exhibits and planetarium shows for curious minds of all ages.",
      category: "Museum",
      location: "Seattle, WA",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%2314b8a6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EScience Center%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.6,
      priceRange: "$",
      operatingHours: "10 AM - 5 PM",
      features: ["Indoor", "Educational", "Interactive"],
    },
    {
      id: "attr-8",
      name: "Brewery Tour Experience",
      description:
        "Visit local craft breweries and learn about the brewing process. Tastings included.",
      category: "Food & Culture",
      location: "Portland, OR",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%23ef4444'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EBrewery Tour%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.8,
      priceRange: "$$",
      operatingHours: "2 PM - 8 PM",
      features: ["Indoor", "Food & Drink", "21+"],
    },
    {
      id: "attr-9",
      name: "Music Festival Grounds",
      description:
        "Outdoor venue hosting live music events and festivals throughout the summer.",
      category: "Entertainment",
      location: "Seattle, WA",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%23a855f7'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EMusic Festival%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.7,
      priceRange: "$$$",
      operatingHours: "Varies by Event",
      features: ["Outdoor", "Music", "Social"],
    },
    {
      id: "attr-10",
      name: "Kayaking Adventure",
      description:
        "Paddle through scenic waterways with guided tours. Equipment and instruction provided.",
      category: "Adventure",
      location: "Seattle, WA",
      images: [
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%2306b6d4'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' fill='white'%3EKayaking%3C/text%3E%3C/svg%3E",
      ],
      rating: 4.9,
      priceRange: "$$",
      operatingHours: "8 AM - 6 PM",
      features: ["Outdoor", "Water Sports", "Guided"],
    },
  ],
  ideas: [],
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
