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
    attractions: [],
    ideas: [],
    activities: [],
    userStats: new Map(),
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
