// Types for the application

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  type: string; // e.g., "running", "climbing", "school", "hiking", "gaming"
  image?: string;
  members: string[]; // User IDs
  createdAt: Date;
  ownerId: string;
  nextEventDate?: Date;
  badges?: GroupBadge[]; // Group badges earned
}

export interface Attraction {
  id: string;
  name: string;
  description: string;
  category: string;
  location: string;
  images: string[];
  rating: number;
  priceRange: string; // e.g., "$", "$$", "$$$"
  operatingHours?: string;
  features: string[];
}

export interface Idea {
  id: string;
  groupId: string;
  attractionId?: string;
  customName?: string;
  customDescription?: string;
  customCategory?: string;
  customRegion?: string;
  suggestedBy: string; // User ID
  votes: string[]; // User IDs who voted
  comments: Comment[];
  createdAt: Date;
  status: "suggested" | "planned" | "completed";
}

export interface Comment {
  id: string;
  userId: string;
  text: string;
  createdAt: Date;
}

export interface ActivityParticipation {
  userId: string;
  status: "accepted" | "declined" | "no_response";
}

export interface Activity {
  id: string;
  groupId: string;
  attractionId?: string;
  ideaId?: string; // Reference to idea from idea store
  customName?: string;
  date: Date;
  status: "planned" | "completed" | "cancelled";
  attendees: string[]; // User IDs - kept for backward compatibility
  participation?: ActivityParticipation[]; // Detailed participation status
  notes?: string;
  photos: Photo[];
  createdAt: Date;
}

export interface Photo {
  id: string;
  url: string;
  caption?: string;
  uploadedBy: string; // User ID
  uploadedAt: Date;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt?: Date;
}

export interface GroupBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedAt?: Date;
}

export interface UserStats {
  userId: string;
  groupsJoined: number;
  activitiesAttended: number;
  photosShared: number;
  badges: Badge[];
}

export interface Post {
  id: string;
  groupId: string;
  authorId: string;
  content: string;
  activityId?: string; // Reference to event/activity
  isPublic: boolean;
  likes: string[]; // User IDs who liked the post
  createdAt: Date;
}
