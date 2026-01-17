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
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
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
        "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=800",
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
        "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800",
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
        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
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
        "https://images.unsplash.com/photo-1581573299071-b4206095311c?w=800",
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
        "https://images.unsplash.com/photo-1522163182402-834f871fd851?w=800",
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
        "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800",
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
        "https://images.unsplash.com/photo-1532634922-8fe0b757fb13?w=800",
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
        "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800",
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
        "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800",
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
