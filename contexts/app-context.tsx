"use client";

import {
  Activity,
  Attraction,
  Group,
  Idea,
  Post,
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
  posts: Post[];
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
    name: "Alex Richter",
    email: "alex@example.com",
    avatar: "",
    bio: "Stadterkunder und Digital Native, der es liebt, neue Orte zu entdecken",
  },
  users: [
    {
      id: "user-1",
      name: "Alex Richter",
      email: "alex@example.com",
      avatar: "",
    },
    {
      id: "user-2",
      name: "Emma Klein",
      email: "emma@example.com",
      avatar: "",
    },
    {
      id: "user-3",
      name: "Katharina Meyer",
      email: "katharina@example.com",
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
      name: "Abenteuer-Freunde",
      description: "Gruppe für Adrenalinjunkies und Outdoor-Enthusiasten",
      type: "adventure",
      members: ["user-1", "user-2", "user-4", "user-5"],
      createdAt: new Date("2025-10-15"),
      ownerId: "user-1",
      nextEventDate: new Date("2026-02-01"),
    },
    {
      id: "group-2",
      name: "Kultur-Entdecker",
      description: "Gemeinsam Museen, Theater und kulturelle Events erleben",
      type: "culture",
      members: ["user-1", "user-3", "user-6"],
      createdAt: new Date("2025-11-20"),
      ownerId: "user-3",
      nextEventDate: new Date("2026-01-25"),
    },
    {
      id: "group-3",
      name: "Wochenend-Krieger",
      description:
        "Das Beste aus unseren Wochenenden mit tollen Aktivitäten machen",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='sky' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%2338bdf8;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%23bae6fd;stop-opacity:1'/%3E%3C/linearGradient%3E%3ClinearGradient id='grass' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%234ade80;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%2322c55e;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='url(%23sky)'/%3E%3Cpath d='M 0 350 Q 200 100 400 350 T 800 350' stroke='%2394a3b8' stroke-width='4' fill='none' opacity='0.5'/%3E%3Cpath d='M 0 360 Q 200 110 400 360 T 800 360' stroke='%2394a3b8' stroke-width='4' fill='none' opacity='0.5'/%3E%3Cline x1='300' y1='108' x2='300' y2='400' stroke='%23cbd5e1' stroke-width='8'/%3E%3Cline x1='200' y1='200' x2='200' y2='400' stroke='%23cbd5e1' stroke-width='6'/%3E%3Cline x1='400' y1='200' x2='400' y2='400' stroke='%23cbd5e1' stroke-width='6'/%3E%3Cline x1='650' y1='208' x2='650' y2='400' stroke='%23cbd5e1' stroke-width='8'/%3E%3Cpath d='M 100 400 C 100 400 150 100 300 100 C 450 100 500 400 500 400' stroke='%23e2e8f0' stroke-width='15' fill='none'/%3E%3Cpath d='M 100 400 C 100 400 150 100 300 100 C 450 100 500 400 500 400' stroke='%233b82f6' stroke-width='5' fill='none' stroke-dasharray='10,10'/%3E%3Cpath d='M 500 400 C 500 400 550 200 650 200 C 750 200 800 350 800 350' stroke='%23e2e8f0' stroke-width='15' fill='none'/%3E%3Cpath d='M 500 400 C 500 400 550 200 650 200 C 750 200 800 350 800 350' stroke='%233b82f6' stroke-width='5' fill='none' stroke-dasharray='10,10'/%3E%3Crect x='280' y='80' width='40' height='20' rx='5' fill='%23ef4444'/%3E%3Ccircle cx='290' cy='100' r='5' fill='%23333'/%3E%3Ccircle cx='310' cy='100' r='5' fill='%23333'/%3E%3Cpath d='M 0 350 C 200 340 600 330 800 350 L 800 400 L 0 400 Z' fill='url(%23grass)'/%3E%3Crect x='70' y='360' width='20' height='40' fill='%2378350f'/%3E%3Ccircle cx='50' cy='340' r='30' fill='%2315803d'/%3E%3Ccircle cx='80' cy='360' r='40' fill='%2316a34a'/%3E%3Crect x='720' y='350' width='20' height='50' fill='%2378350f'/%3E%3Cpath d='M 690 350 L 730 250 L 770 350 Z' fill='%2315803d'/%3E%3Cpath d='M 690 350 L 730 280 L 770 350 Z' fill='%2316a34a' opacity='0.7'/%3E%3Ccircle cx='700' cy='60' r='40' fill='%23fbbf24'/%3E%3Ccircle cx='700' cy='60' r='50' fill='%23fcd34d' opacity='0.3'/%3E%3Ctext x='400' y='380' text-anchor='middle' font-family='Arial Black, sans-serif' font-size='40' fill='white' stroke='%230284c7' stroke-width='2'%3EEUROPA PARK%3C/text%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%231e293b;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%230f172a;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='url(%23bg)'/%3E%3Ccircle cx='400' cy='200' r='120' stroke='%2338bdf8' stroke-width='2' fill='none' opacity='0.5'/%3E%3Cellipse cx='400' cy='200' rx='180' ry='60' stroke='%2338bdf8' stroke-width='2' fill='none' transform='rotate(45 400 200)' opacity='0.7'/%3E%3Cellipse cx='400' cy='200' rx='180' ry='60' stroke='%2338bdf8' stroke-width='2' fill='none' transform='rotate(-45 400 200)' opacity='0.7'/%3E%3Ccircle cx='400' cy='200' r='30' fill='%23fbbf24'/%3E%3Ccircle cx='527' cy='327' r='10' fill='%2338bdf8'/%3E%3Ccircle cx='273' cy='73' r='10' fill='%2338bdf8'/%3E%3Ctext x='400' y='380' text-anchor='middle' font-family='Arial, sans-serif' font-size='32' fill='%23f8fafc' font-weight='bold'%3EDEUTSCHES MUSEUM%3C/text%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='sky_zoo' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23bae6fd;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%23f0f9ff;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='url(%23sky_zoo)'/%3E%3Cpath d='M 0 300 Q 400 280 800 300 L 800 400 L 0 400 Z' fill='%2386efac'/%3E%3Crect x='100' y='250' width='30' height='100' fill='%2378350f'/%3E%3Ccircle cx='115' cy='230' r='50' fill='%2322c55e'/%3E%3Crect x='360' y='280' width='30' height='60' fill='%2364748b'/%3E%3Crect x='420' y='280' width='30' height='60' fill='%2364748b'/%3E%3Crect x='480' y='280' width='30' height='60' fill='%2364748b'/%3E%3Crect x='540' y='280' width='30' height='60' fill='%2364748b'/%3E%3Cellipse cx='460' cy='280' rx='110' ry='70' fill='%2394a3b8'/%3E%3Ccircle cx='360' cy='230' r='40' fill='%2394a3b8'/%3E%3Ccircle cx='380' cy='250' r='50' fill='%2394a3b8'/%3E%3Ccircle cx='370' cy='240' r='3' fill='black'/%3E%3Cpath d='M 350 270 Q 330 300 340 330' stroke='%2394a3b8' stroke-width='12' fill='none' stroke-linecap='round'/%3E%3Cpath d='M 360 280 Q 350 300 370 290' stroke='%23f8fafc' stroke-width='6' fill='none'/%3E%3Crect x='700' y='280' width='20' height='80' fill='%2378350f'/%3E%3Ccircle cx='710' cy='260' r='40' fill='%234ade80'/%3E%3Ctext x='400' y='380' text-anchor='middle' font-family='Arial, sans-serif' font-size='36' fill='white' font-weight='bold' style='text-shadow: 2px 2px 4px %23059669'%3EKÖLNER ZOO%3C/text%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='bg-mini' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23475569;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%231e293b;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='url(%23bg-mini)'/%3E%3Crect x='100' y='250' width='600' height='40' fill='%2364748b'/%3E%3Crect x='120' y='250' width='560' height='10' fill='%2394a3b8'/%3E%3Cline x1='120' y1='265' x2='680' y2='265' stroke='%23333' stroke-width='4' stroke-dasharray='10,10'/%3E%3Crect x='200' y='220' width='120' height='60' rx='5' fill='%23ef4444'/%3E%3Crect x='210' y='230' width='30' height='20' fill='%23bfdbfe'/%3E%3Crect x='250' y='230' width='30' height='20' fill='%23bfdbfe'/%3E%3Crect x='330' y='220' width='120' height='60' rx='5' fill='%233b82f6'/%3E%3Crect x='340' y='230' width='30' height='20' fill='%23bfdbfe'/%3E%3Crect x='380' y='230' width='30' height='20' fill='%23bfdbfe'/%3E%3Crect x='460' y='220' width='120' height='60' rx='5' fill='%233b82f6'/%3E%3Crect x='470' y='230' width='30' height='20' fill='%23bfdbfe'/%3E%3Crect x='510' y='230' width='30' height='20' fill='%23bfdbfe'/%3E%3Ccircle cx='230' cy='280' r='12' fill='%23333'/%3E%3Ccircle cx='290' cy='280' r='12' fill='%23333'/%3E%3Ccircle cx='360' cy='280' r='12' fill='%23333'/%3E%3Ccircle cx='420' cy='280' r='12' fill='%23333'/%3E%3Ccircle cx='490' cy='280' r='12' fill='%23333'/%3E%3Ccircle cx='550' cy='280' r='12' fill='%23333'/%3E%3Crect x='50' y='180' width='60' height='120' fill='%2365a30d'/%3E%3Cpath d='M 50 180 L 80 140 L 110 180 Z' fill='%234d7c0f'/%3E%3Ctext x='400' y='100' text-anchor='middle' font-family='Courier New, monospace' font-size='40' fill='%23fca5a5' font-weight='bold' letter-spacing='5'%3EMINIATUR\nWUNDERLAND%3C/text%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='bg-esc' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23000000;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%23333333;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='url(%23bg-esc)'/%3E%3Crect x='100' y='50' width='600' height='300' rx='20' fill='none' stroke='%23ef4444' stroke-width='5' opacity='0.7'/%3E%3Ccircle cx='400' cy='200' r='80' fill='none' stroke='%23ef4444' stroke-width='5'/%3E%3Cpath d='M 400 150 L 400 250' stroke='%23ef4444' stroke-width='5'/%3E%3Cpath d='M 350 200 L 450 200' stroke='%23ef4444' stroke-width='5'/%3E%3Ctext x='400' y='360' text-anchor='middle' font-family='Courier New, monospace' font-size='40' fill='%23ef4444' font-weight='bold' letter-spacing='5'%3EESCAPE ROOM%3C/text%3E%3Ctext x='400' y='100' text-anchor='middle' font-family='Courier New, monospace' font-size='30' fill='%23ef4444' font-weight='bold' opacity='0.8'%3E60:00%3C/text%3E%3Cpath d='M 150 150 L 200 200 L 150 250' stroke='%23ef4444' stroke-width='5' fill='none' opacity='0.5'/%3E%3Cpath d='M 650 150 L 600 200 L 650 250' stroke='%23ef4444' stroke-width='5' fill='none' opacity='0.5'/%3E%3Crect x='360' y='160' width='80' height='80' fill='%23ef4444' opacity='0.2'/%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='bg-h' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23f1f5f9;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%23e2e8f0;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='url(%23bg-h)'/%3E%3Cpath d='M 100 0 L 150 400 L 700 400 L 750 0' fill='%23cbd5e1'/%3E%3Cpath d='M 150 0 L 200 400 L 650 400 L 700 0' fill='%2394a3b8'/%3E%3Cpath d='M 200 0 L 250 400 L 600 400 L 650 0' fill='%2364748b'/%3E%3Ccircle cx='300' cy='100' r='10' fill='%23ef4444'/%3E%3Ccircle cx='350' cy='150' r='10' fill='%233b82f6'/%3E%3Ccircle cx='400' cy='200' r='10' fill='%2322c55e'/%3E%3Ccircle cx='450' cy='250' r='10' fill='%23eab308'/%3E%3Ccircle cx='500' cy='300' r='10' fill='%23a855f7'/%3E%3Ccircle cx='320' cy='300' r='10' fill='%23ef4444'/%3E%3Ccircle cx='380' cy='220' r='10' fill='%233b82f6'/%3E%3Ccircle cx='420' cy='120' r='10' fill='%2322c55e'/%3E%3Ccircle cx='480' cy='180' r='10' fill='%23eab308'/%3E%3Ccircle cx='520' cy='80' r='10' fill='%23a855f7'/%3E%3Cpath d='M 350 350 L 360 300 L 370 320' stroke='%23333' stroke-width='4' fill='none'/%3E%3Ccircle cx='360' cy='290' r='15' fill='%23fbbf24'/%3E%3Crect x='355' y='305' width='10' height='20' fill='%23fbbf24'/%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='bg-p' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23c4b5fd;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%23a78bfa;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='url(%23bg-p)'/%3E%3Cpath d='M 0 350 Q 200 250 400 350 T 800 350' fill='%236dac4f'/%3E%3Cpath d='M 0 100 Q 200 300 400 100 T 800 100' stroke='%237c3aed' stroke-width='10' fill='none'/%3E%3Cpath d='M 0 200 Q 200 400 400 200 T 800 200' stroke='%23db2777' stroke-width='10' fill='none' opacity='0.7'/%3E%3Crect x='350' y='180' width='100' height='200' rx='10' fill='%23e2e8f0'/%3E%3Crect x='360' y='200' width='20' height='30' fill='%2338bdf8'/%3E%3Crect x='390' y='200' width='20' height='30' fill='%2338bdf8'/%3E%3Crect x='420' y='200' width='20' height='30' fill='%2338bdf8'/%3E%3Cpolygon points='340,180 400,100 460,180' fill='%23ef4444'/%3E%3Ccircle cx='400' cy='320' r='30' fill='%23fbbf24'/%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='beer' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23facc15;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%23eab308;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='%2378350f'/%3E%3Crect x='100' y='50' width='600' height='300' fill='%23451a03' rx='20'/%3E%3Crect x='300' y='100' width='200' height='220' rx='10' fill='url(%23beer)' stroke='white' stroke-width='5'/%3E%3Crect x='300' y='80' width='200' height='40' rx='10' fill='white'/%3E%3Ccircle cx='320' cy='90' r='15' fill='white'/%3E%3Ccircle cx='350' cy='85' r='20' fill='white'/%3E%3Ccircle cx='400' cy='80' r='25' fill='white'/%3E%3Ccircle cx='450' cy='85' r='20' fill='white'/%3E%3Ccircle cx='480' cy='90' r='15' fill='white'/%3E%3Cpath d='M 500 150 Q 550 150 550 200 T 500 250' stroke='white' stroke-width='15' fill='none'/%3E%3Ctext x='400' y='360' text-anchor='middle' font-family='Georgia, serif' font-size='30' fill='%23fef3c7' font-weight='bold'%3EBRAUKUNST%3C/text%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='philh' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23facc15;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%23eab308;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='%231e293b'/%3E%3Cpath d='M 100 350 L 200 150 L 300 250 L 400 120 L 550 280 L 700 350 Z' fill='url(%23philh)' stroke='%23fef08a' stroke-width='2'/%3E%3Cpath d='M 120 350 L 210 170 L 290 260 L 390 140 L 530 290 L 680 350 Z' fill='%23fde047' opacity='0.5'/%3E%3Cpath d='M 0 350 L 800 350 L 800 400 L 0 400 Z' fill='%23334155'/%3E%3Ccircle cx='200' cy='150' r='5' fill='white'/%3E%3Ccircle cx='400' cy='120' r='5' fill='white'/%3E%3Cpath d='M 100 50 Q 250 100 400 50 T 700 80' stroke='%23fbbf24' stroke-width='2' fill='none' opacity='0.3'/%3E%3Cpath d='M 50 80 Q 200 30 350 80 T 650 50' stroke='%23fbbf24' stroke-width='2' fill='none' opacity='0.3'/%3E%3Ctext x='400' y='380' text-anchor='middle' font-family='Arial, sans-serif' font-size='24' fill='white' letter-spacing='5'%3EPHILHARMONIE%3C/text%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='water_spree' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%230ea5e9;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%230369a1;stop-opacity:1'/%3E%3C/linearGradient%3E%3ClinearGradient id='forest' x1='0%25' y1='0%25' x2='100%25' y2='0%25'%3E%3Cstop offset='0%25' style='stop-color:%23166534;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%2315803d;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='%23ecfccb'/%3E%3Cpath d='M 0 0 L 250 0 L 200 400 L 0 400 Z' fill='url(%23forest)'/%3E%3Cpath d='M 800 0 L 550 0 L 600 400 L 800 400 Z' fill='url(%23forest)'/%3E%3Crect x='200' y='250' width='400' height='150' fill='url(%23water_spree)'/%3E%3Cpath d='M 200 250 Q 400 220 600 250 L 600 400 L 200 400 Z' fill='url(%23water_spree)'/%3E%3Cpath d='M 300 300 Q 400 350 500 300 L 480 280 L 320 280 Z' fill='%23d97706'/%3E%3Ccircle cx='380' cy='290' r='10' fill='%23fcd34d'/%3E%3Cpath d='M 450 280 L 470 230' stroke='%2392400e' stroke-width='4'/%3E%3Cpath d='M 350 280 L 330 230' stroke='%2392400e' stroke-width='4'/%3E%3Ccircle cx='100' cy='150' r='50' fill='%234ade80' opacity='0.5'/%3E%3Ccircle cx='700' cy='100' r='60' fill='%234ade80' opacity='0.5'/%3E%3Ctext x='400' y='380' text-anchor='middle' font-family='Verdana, sans-serif' font-size='28' fill='white' font-weight='bold' stroke='%23064e3b' stroke-width='1'%3ESPREEWALD%3C/text%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='sky_neu' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23bfdbfe;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%2360a5fa;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='url(%23sky_neu)'/%3E%3Cpath d='M 0 400 L 300 250 L 500 300 L 800 150 L 800 400 Z' fill='%2315803d'/%3E%3Crect x='350' y='180' width='100' height='150' fill='white'/%3E%3Crect x='360' y='200' width='20' height='30' fill='%231e293b'/%3E%3Crect x='420' y='200' width='20' height='30' fill='%231e293b'/%3E%3Cpath d='M 350 180 L 400 100 L 450 180' fill='%231e3a8a'/%3E%3Crect x='280' y='220' width='70' height='110' fill='white'/%3E%3Cpath d='M 280 220 L 315 160 L 350 220' fill='%231e3a8a'/%3E%3Crect x='450' y='220' width='70' height='110' fill='white'/%3E%3Cpath d='M 450 220 L 485 160 L 520 220' fill='%231e3a8a'/%3E%3Crect x='300' y='250' width='15' height='25' fill='%231e293b'/%3E%3Crect x='485' y='250' width='15' height='25' fill='%231e293b'/%3E%3Ctext x='400' y='380' text-anchor='middle' font-family='serif' font-size='30' fill='white' font-weight='bold' font-style='italic'%3ESchloss Neuschwanstein%3C/text%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='sky_hp' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23a5f3fc;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%23ecfeff;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='url(%23sky_hp)'/%3E%3Cpath d='M 0 350 Q 200 300 400 350 T 800 350 L 800 400 L 0 400 Z' fill='%234ade80'/%3E%3Cpath d='M 100 350 L 150 150 L 250 350' fill='none' stroke='%23374151' stroke-width='10'/%3E%3Cpath d='M 150 150 Q 300 0 450 150 T 750 250' fill='none' stroke='%23d946ef' stroke-width='12' stroke-linecap='round'/%3E%3Cpath d='M 150 150 Q 300 0 450 150 T 750 250' fill='none' stroke='%23f0abfc' stroke-width='4' stroke-linecap='round'/%3E%3Crect x='420' y='140' width='60' height='30' rx='5' fill='%23ef4444' transform='rotate(15 450 155)'/%3E%3Crect x='430' y='145' width='10' height='10' fill='%23fef9c3' transform='rotate(15 450 155)'/%3E%3Crect x='460' y='145' width='10' height='10' fill='%23fef9c3' transform='rotate(15 450 155)'/%3E%3Cpath d='M 50 350 L 100 200' stroke='%23374151' stroke-width='5'/%3E%3Cpath d='M 200 350 L 250 200' stroke='%23374151' stroke-width='5'/%3E%3Ccircle cx='700' cy='100' r='40' fill='%23fde047'/%3E%3Ctext x='400' y='380' text-anchor='middle' font-family='Arial Black, sans-serif' font-size='36' fill='%23a21caf' stroke='white' stroke-width='2'%3EHEIDE PARK%3C/text%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='dome_sky' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%237dd3fc;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%23e0f2fe;stop-opacity:1'/%3E%3C/linearGradient%3E%3ClinearGradient id='water_trop' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%2322d3ee;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%2306b6d4;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='url(%23dome_sky)'/%3E%3Cpath d='M 0 320 Q 200 300 400 320 T 800 320 L 800 400 L 0 400 Z' fill='url(%23water_trop)'/%3E%3Cpath d='M 50 400 L 800 400 L 800 350 Q 600 320 400 350 T 50 400' fill='%23fde047'/%3E%3Cpath d='M 0 100 Q 400 -50 800 100' stroke='%2394a3b8' stroke-width='4' fill='none' opacity='0.5'/%3E%3Cpath d='M 100 120 Q 400 -20 700 120' stroke='%2394a3b8' stroke-width='4' fill='none' opacity='0.5'/%3E%3Cpath d='M 100 350 Q 150 200 200 350' fill='%2316a34a'/%3E%3Cpath d='M 700 350 Q 650 200 600 350' fill='%2316a34a'/%3E%3Crect x='140' y='250' width='20' height='120' fill='%2378350f' transform='rotate(-5 150 310)'/%3E%3Cpath d='M 140 250 L 100 220 L 150 250 L 120 180 L 160 250 L 200 200 L 170 260' fill='%2315803d'/%3E%3Ccircle cx='400' cy='50' r='30' fill='%23fef9c3' opacity='0.8'/%3E%3Ctext x='400' y='380' text-anchor='middle' font-family='Verdana, sans-serif' font-size='32' fill='white' font-weight='bold' stroke='%230891b2' stroke-width='1'%3ETROPICAL ISLANDS%3C/text%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='wall' x1='0%25' y1='0%25' x2='100%25' y2='0%25'%3E%3Cstop offset='0%25' style='stop-color:%23e5e5e5;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%23f5f5f5;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='%23fafafa'/%3E%3Crect x='100' y='100' width='600' height='250' fill='url(%23wall)' stroke='%23d4d4d4' stroke-width='2'/%3E%3Crect x='200' y='150' width='120' height='150' fill='%23a16207' stroke='%2378350f' stroke-width='8'/%3E%3Crect x='210' y='160' width='100' height='130' fill='%23fca5a5'/%3E%3Ccircle cx='260' cy='225' r='30' fill='%23fecaca'/%3E%3Crect x='480' y='150' width='120' height='150' fill='%231e3a8a' stroke='%23172554' stroke-width='8'/%3E%3Crect x='490' y='160' width='100' height='130' fill='%2393c5fd'/%3E%3Cpath d='M 490 290 L 590 160' stroke='white' stroke-width='2' opacity='0.5'/%3E%3Crect x='340' y='300' width='120' height='50' fill='%23737373'/%3E%3Crect x='360' y='310' width='80' height='40' fill='%23404040'/%3E%3Ctext x='400' y='80' text-anchor='middle' font-family='Times New Roman, serif' font-size='40' fill='%23333' font-style='italic'%3EKunst ist Leben%3C/text%3E%3Ctext x='400' y='380' text-anchor='middle' font-family='Arial, sans-serif' font-size='24' fill='%23525252' letter-spacing='2'%3EHAMBURGER KUNSTHALLE%3C/text%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='sky_alps' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%230ea5e9;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%23bae6fd;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='url(%23sky_alps)'/%3E%3Cpath d='M 0 400 L 200 250 L 400 350 L 600 200 L 800 350 L 800 400 Z' fill='%2364748b'/%3E%3Cpath d='M 150 288 L 200 250 L 250 275' fill='white'/%3E%3Cpath d='M 550 238 L 600 200 L 650 238' fill='white'/%3E%3Cpath d='M 200 150 L 600 150 L 550 180 L 250 180 Z' fill='%23e2e8f0'/%3E%3Cpath d='M 200 150 L 150 120 L 200 150' fill='%2394a3b8'/%3E%3Cpath d='M 600 150 L 650 120 L 600 150' fill='%2394a3b8'/%3E%3Crect x='380' y='140' width='40' height='60' fill='%23334155' rx='5'/%3E%3Cellipse cx='400' cy='150' rx='150' ry='10' fill='%23cbd5e1' opacity='0.5'/%3E%3Ccircle cx='400' cy='150' r='5' fill='%23ef4444'/%3E%3Ctext x='400' y='380' text-anchor='middle' font-family='Arial, sans-serif' font-size='28' fill='white' font-weight='bold' style='text-shadow: 2px 2px 4px %23000'%3EALPENFLUG%3C/text%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3CradialGradient id='neon_glow' cx='50%25' cy='50%25' r='50%25'%3E%3Cstop offset='0%25' style='stop-color:%23d946ef;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%23000000;stop-opacity:1'/%3E%3C/radialGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='black'/%3E%3Cpath d='M 100 300 Q 400 100 700 300' stroke='%2322c55e' stroke-width='10' fill='none'/%3E%3Cpath d='M 100 300 Q 400 100 700 300' stroke='%234ade80' stroke-width='4' fill='none' stroke-dasharray='20,10'/%3E%3Ccircle cx='400' cy='200' r='100' fill='url(%23neon_glow)' opacity='0.5'/%3E%3Ccircle cx='400' cy='200' r='80' stroke='%23a855f7' stroke-width='4' fill='none'/%3E%3Ccircle cx='400' cy='200' r='60' stroke='%23e879f9' stroke-width='2' fill='none'/%3E%3Ccircle cx='600' cy='280' r='15' fill='white'/%3E%3Ccircle cx='600' cy='280' r='15' fill='%23fde047' opacity='0.8'/%3E%3Crect x='150' y='250' width='20' height='80' fill='%233b82f6'/%3E%3Ccircle cx='160' cy='250' r='20' fill='%2360a5fa'/%3E%3Cpath d='M 50 50 L 100 100 M 700 50 L 750 100' stroke='%23f472b6' stroke-width='5'/%3E%3Ctext x='400' y='350' text-anchor='middle' font-family='Courier New, monospace' font-size='32' fill='%23bef264' font-weight='bold' style='text-shadow: 0 0 10px %2384cc16'%3ENEON GOLF%3C/text%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3CradialGradient id='light_bulb' cx='50%25' cy='0%25'%3E%3Cstop offset='0%25' style='stop-color:%23fef3c7;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%23171717;stop-opacity:1'/%3E%3C/radialGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='%23171717'/%3E%3Cpath d='M 100 100 L 700 100 L 700 350 L 100 350 Z' fill='%23404040'/%3E%3Crect x='100' y='100' width='600' height='250' fill='url(%23light_bulb)' opacity='0.3'/%3E%3Cpath d='M 150 100 L 150 350' stroke='%23262626' stroke-width='10'/%3E%3Cpath d='M 650 100 L 650 350' stroke='%23262626' stroke-width='10'/%3E%3Crect x='300' y='150' width='200' height='150' fill='%23171717' stroke='%23525252' stroke-width='4'/%3E%3Cpath d='M 300 150 L 350 300 L 450 300 L 500 150' fill='none' stroke='%23737373' stroke-width='2' opacity='0.5'/%3E%3Ccircle cx='400' cy='50' r='10' fill='%23fef9c3'/%3E%3Cpath d='M 400 50 L 400 120' stroke='%23171717' stroke-width='2'/%3E%3Ctext x='400' y='240' text-anchor='middle' font-family='Courier New, monospace' font-size='24' fill='%23ef4444' font-weight='bold' opacity='0.8'%3EACHTUNG%3C/text%3E%3Ctext x='400' y='380' text-anchor='middle' font-family='Arial, sans-serif' font-size='24' fill='%23a3a3a3'%3EUNTERWELTEN%3C/text%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='water_fall' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23e0f2fe;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%230284c7;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='%230ea5e9'/%3E%3Cpath d='M 0 0 L 800 0 L 800 200 Q 400 300 0 200 Z' fill='url(%23water_fall)'/%3E%3Cpath d='M 100 100 L 200 80 L 300 120 L 250 180 Z' fill='%23525252'/%3E%3Cpath d='M 500 100 L 600 50 L 700 120 L 650 180 Z' fill='%23525252'/%3E%3Cpath d='M 350 100 Q 400 50 450 100' fill='%23525252'/%3E%3Cpath d='M 0 200 Q 200 250 400 220 T 800 220' stroke='white' stroke-width='5' fill='none' opacity='0.7'/%3E%3Cpath d='M 300 300 L 500 300 L 480 350 L 320 350 Z' fill='%23dc2626'/%3E%3Crect x='350' y='280' width='10' height='20' fill='%23171717'/%3E%3Crect x='350' y='280' width='30' height='15' fill='%23fefce8'/%3E%3Ccircle cx='400' cy='320' r='15' fill='white'/%3E%3Cpath d='M 280 340 L 520 340' stroke='white' stroke-width='2' opacity='0.5'/%3E%3Ctext x='400' y='380' text-anchor='middle' font-family='Verdana, sans-serif' font-size='28' fill='white' font-weight='bold' font-style='italic'%3ERHEINFALL%3C/text%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='snow_grad' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23e0f2fe;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%23f8fafc;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='%23bfdbfe'/%3E%3Cpath d='M 0 400 L 200 150 L 500 400 L 800 200 L 800 400 Z' fill='url(%23snow_grad)'/%3E%3Cpath d='M 150 200 L 300 350 L 400 250 L 600 400' stroke='%23bae6fd' stroke-width='3' fill='none'/%3E%3Ccircle cx='100' cy='50' r='30' fill='white' opacity='0.8'/%3E%3Cpath d='M 50 100 L 750 100' stroke='black' stroke-width='1'/%3E%3Crect x='200' y='100' width='30' height='40' fill='%23ef4444' rx='5'/%3E%3Cpath d='M 215 100 L 215 80' stroke='black' stroke-width='1'/%3E%3Crect x='400' y='100' width='30' height='40' fill='%23ef4444' rx='5'/%3E%3Cpath d='M 415 100 L 415 80' stroke='black' stroke-width='1'/%3E%3Crect x='600' y='100' width='30' height='40' fill='%23ef4444' rx='5'/%3E%3Cpath d='M 615 100 L 615 80' stroke='black' stroke-width='1'/%3E%3Ccircle cx='300' cy='300' r='12' fill='%231e3a8a'/%3E%3Cpath d='M 300 300 L 310 330 L 290 330 Z' fill='%231e3a8a'/%3E%3Cpath d='M 280 340 L 330 350' stroke='%23374151' stroke-width='3' transform='rotate(15 305 345)'/%3E%3Ccircle cx='500' cy='250' r='12' fill='%23dc2626'/%3E%3Cpath d='M 500 250 L 510 280 L 490 280 Z' fill='%23dc2626'/%3E%3Crect x='480' y='290' width='50' height='10' fill='%23374151' transform='rotate(-10 500 290)'/%3E%3Ctext x='400' y='380' text-anchor='middle' font-family='Verdana, sans-serif' font-size='28' fill='%231e40af' font-weight='bold' font-style='italic'%3EWINTERBERG%3C/text%3E%3C/svg%3E",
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
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cdefs%3E%3ClinearGradient id='sea_water' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%230284c7;stop-opacity:1'/%3E%3Cstop offset='100%25' style='stop-color:%231e3a8a;stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='400' fill='url(%23sea_water)'/%3E%3Ccircle cx='200' cy='200' r='10' fill='white' opacity='0.2'/%3E%3Ccircle cx='600' cy='300' r='15' fill='white' opacity='0.1'/%3E%3Ccircle cx='400' cy='100' r='5' fill='white' opacity='0.15'/%3E%3Cpath d='M 150 250 Q 200 230 250 250 T 350 250' fill='none' stroke='%2338bdf8' stroke-width='2' opacity='0.4'/%3E%3Cpath d='M 500 150 Q 550 130 600 150 T 700 150' fill='none' stroke='%2338bdf8' stroke-width='2' opacity='0.4'/%3E%3Cpath d='M 300 200 L 350 180 L 350 220 Z' fill='%23fbbf24'/%3E%3Cellipse cx='380' cy='200' rx='40' ry='25' fill='%23fbbf24'/%3E%3Ccircle cx='400' cy='190' r='3' fill='black'/%3E%3Cpath d='M 550 300 L 520 280 L 520 320 Z' fill='%23f472b6'/%3E%3Cellipse cx='500' cy='300' rx='30' ry='20' fill='%23f472b6'/%3E%3Ccircle cx='490' cy='295' r='2' fill='black'/%3E%3Cpath d='M 0 400 Q 100 350 200 380 T 400 360 T 600 380 T 800 400 L 800 400 L 0 400 Z' fill='%230f172a'/%3E%3Cpath d='M 50 380 L 50 320 Q 70 340 90 320 Q 70 360 50 380' fill='%2322c55e'/%3E%3Cpath d='M 750 380 L 750 300 Q 720 330 700 300 Q 720 350 750 380' fill='%2322c55e'/%3E%3Ctext x='400' y='360' text-anchor='middle' font-family='Arial, sans-serif' font-size='32' fill='%23e0f2fe' font-weight='bold' letter-spacing='3'%3ESEA LIFE%3C/text%3E%3C/svg%3E",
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
    // Catalog idea 2 for Adventure Seekers - Phantasialand Brühl
    {
      id: "idea-catalog-3",
      groupId: "group-1",
      attractionId: "attr-7",
      suggestedBy: "user-2",
      votes: ["user-4"],
      comments: [],
      createdAt: new Date("2026-01-17"),
      status: "suggested" as const,
    },
  ],
  activities: [
    // GROUP 1 (Adventure Seekers): 3 Past, 2 Planned
    // Past 1 - Global activity
    {
      id: "activity-g1-past-1",
      groupId: "group-1",
      attractionId: "attr-6", // Kletterhalle Frankfurt
      date: new Date("2025-12-15T14:00:00"),
      status: "completed",
      attendees: ["user-1", "user-2", "user-4"],
      participation: [
        { userId: "user-1", status: "accepted" },
        { userId: "user-2", status: "accepted" },
        { userId: "user-4", status: "accepted" },
        { userId: "user-5", status: "declined" },
      ],
      notes: "Bringt eigene Kletterschuhe mit, falls vorhanden!",
      photos: [],
      createdAt: new Date("2025-12-01"),
    },
    // Past 2 - Custom activity
    {
      id: "activity-g1-past-2",
      groupId: "group-1",
      customName: "Wanderung Schwarzwald",
      date: new Date("2025-11-20T10:00:00"),
      status: "completed",
      attendees: ["user-1", "user-5"],
      participation: [
        { userId: "user-1", status: "accepted" },
        { userId: "user-2", status: "declined" },
        { userId: "user-4", status: "no_response" },
        { userId: "user-5", status: "accepted" },
      ],
      notes: "Schöne Tour, aber anstrengend!",
      photos: [],
      createdAt: new Date("2025-11-10"),
    },
    // Past 3 - Idea from idea store
    {
      id: "activity-g1-past-3",
      groupId: "group-1",
      ideaId: "idea-custom-1", // Hochseilgarten Schwarzwald
      customName: "Hochseilgarten Schwarzwald",
      date: new Date("2025-10-15T13:00:00"),
      status: "completed",
      attendees: ["user-2", "user-4"],
      participation: [
        { userId: "user-1", status: "declined" },
        { userId: "user-2", status: "accepted" },
        { userId: "user-4", status: "accepted" },
        { userId: "user-5", status: "no_response" },
      ],
      notes: "Tolle Erfahrung für alle!",
      photos: [],
      createdAt: new Date("2025-10-01"),
    },
    // Planned 1 - Global activity
    {
      id: "activity-g1-planned-1",
      groupId: "group-1",
      attractionId: "attr-1", // Europa-Park
      date: new Date("2026-02-01T09:00:00"),
      status: "planned",
      attendees: ["user-1", "user-2", "user-5"],
      participation: [
        { userId: "user-1", status: "accepted" },
        { userId: "user-2", status: "accepted" },
        { userId: "user-4", status: "declined" },
        { userId: "user-5", status: "accepted" },
      ],
      notes:
        "Früh da sein um Warteschlangen zu vermeiden. Mittagessen im Park.",
      photos: [],
      createdAt: new Date("2026-01-10"),
    },
    // Planned 2 - Idea from idea store (catalog)
    {
      id: "activity-g1-planned-2",
      groupId: "group-1",
      ideaId: "idea-catalog-3", // Phantasialand idea
      attractionId: "attr-7", // Phantasialand
      date: new Date("2026-03-15T10:00:00"),
      status: "planned",
      attendees: ["user-1", "user-4", "user-5"],
      participation: [
        { userId: "user-1", status: "accepted" },
        { userId: "user-2", status: "no_response" },
        { userId: "user-4", status: "accepted" },
        { userId: "user-5", status: "accepted" },
      ],
      notes: "Alternative zum Europa-Park - noch mehr Achterbahnen!",
      photos: [],
      createdAt: new Date("2026-01-12"),
    },

    // GROUP 2 (Culture Club): 10 Past, 0 Planned
    // Past 1
    {
      id: "activity-g2-past-1",
      groupId: "group-2",
      attractionId: "attr-2", // Deutsches Museum München
      date: new Date("2025-11-28T10:00:00"),
      status: "completed",
      attendees: ["user-1", "user-3"],
      participation: [
        { userId: "user-1", status: "accepted" },
        { userId: "user-3", status: "accepted" },
        { userId: "user-6", status: "declined" },
      ],
      notes: "Sehr interessante Ausstellung zur Raumfahrt!",
      photos: [],
      createdAt: new Date("2025-11-15"),
    },
    // Past 2
    {
      id: "activity-g2-past-2",
      groupId: "group-2",
      attractionId: "attr-9", // Berliner Philharmonie
      date: new Date("2025-11-10T19:30:00"),
      status: "completed",
      attendees: ["user-3", "user-6"],
      participation: [
        { userId: "user-1", status: "declined" },
        { userId: "user-3", status: "accepted" },
        { userId: "user-6", status: "accepted" },
      ],
      notes: "Wunderbares Konzert!",
      photos: [],
      createdAt: new Date("2025-10-25"),
    },
    // Past 3
    {
      id: "activity-g2-past-3",
      groupId: "group-2",
      attractionId: "attr-14", // Hamburger Kunsthalle
      date: new Date("2025-10-20T14:00:00"),
      status: "completed",
      attendees: ["user-1", "user-3", "user-6"],
      participation: [
        { userId: "user-1", status: "accepted" },
        { userId: "user-3", status: "accepted" },
        { userId: "user-6", status: "accepted" },
      ],
      notes: "Beeindruckende Kunstsammlung",
      photos: [],
      createdAt: new Date("2025-10-05"),
    },
    // Past 4
    {
      id: "activity-g2-past-4",
      groupId: "group-2",
      customName: "Theaterbesuch",
      date: new Date("2025-09-15T20:00:00"),
      status: "completed",
      attendees: ["user-1", "user-6"],
      participation: [
        { userId: "user-1", status: "accepted" },
        { userId: "user-3", status: "declined" },
        { userId: "user-6", status: "accepted" },
      ],
      notes: "Hamlet - großartige Inszenierung",
      photos: [],
      createdAt: new Date("2025-09-01"),
    },
    // Past 5
    {
      id: "activity-g2-past-5",
      groupId: "group-2",
      attractionId: "attr-2", // Deutsches Museum München
      date: new Date("2025-08-22T11:00:00"),
      status: "completed",
      attendees: ["user-3"],
      participation: [
        { userId: "user-1", status: "no_response" },
        { userId: "user-3", status: "accepted" },
        { userId: "user-6", status: "declined" },
      ],
      notes: "Sonderausstellung zu Energie",
      photos: [],
      createdAt: new Date("2025-08-10"),
    },
    // Past 6
    {
      id: "activity-g2-past-6",
      groupId: "group-2",
      attractionId: "attr-17", // Berliner Unterwelten
      date: new Date("2025-07-30T15:00:00"),
      status: "completed",
      attendees: ["user-1", "user-3"],
      participation: [
        { userId: "user-1", status: "accepted" },
        { userId: "user-3", status: "accepted" },
        { userId: "user-6", status: "declined" },
      ],
      notes: "Faszinierende Geschichte!",
      photos: [],
      createdAt: new Date("2025-07-15"),
    },
    // Past 7
    {
      id: "activity-g2-past-7",
      groupId: "group-2",
      customName: "Buchclub Meeting",
      date: new Date("2025-07-05T18:00:00"),
      status: "completed",
      attendees: ["user-1", "user-3", "user-6"],
      participation: [
        { userId: "user-1", status: "accepted" },
        { userId: "user-3", status: "accepted" },
        { userId: "user-6", status: "accepted" },
      ],
      notes: "Diskussion über aktuellen Roman",
      photos: [],
      createdAt: new Date("2025-06-20"),
    },
    // Past 8
    {
      id: "activity-g2-past-8",
      groupId: "group-2",
      attractionId: "attr-14", // Hamburger Kunsthalle
      date: new Date("2025-06-15T13:00:00"),
      status: "completed",
      attendees: ["user-3", "user-6"],
      participation: [
        { userId: "user-1", status: "declined" },
        { userId: "user-3", status: "accepted" },
        { userId: "user-6", status: "accepted" },
      ],
      notes: "Neue Ausstellung zeitgenössischer Kunst",
      photos: [],
      createdAt: new Date("2025-06-01"),
    },
    // Past 9
    {
      id: "activity-g2-past-9",
      groupId: "group-2",
      customName: "Oper: Die Zauberflöte",
      date: new Date("2025-05-20T19:00:00"),
      status: "completed",
      attendees: ["user-1", "user-3"],
      participation: [
        { userId: "user-1", status: "accepted" },
        { userId: "user-3", status: "accepted" },
        { userId: "user-6", status: "no_response" },
      ],
      notes: "Klassisches Meisterwerk",
      photos: [],
      createdAt: new Date("2025-05-01"),
    },
    // Past 10
    {
      id: "activity-g2-past-10",
      groupId: "group-2",
      attractionId: "attr-2", // Deutsches Museum
      date: new Date("2025-04-10T10:30:00"),
      status: "completed",
      attendees: ["user-1", "user-6"],
      participation: [
        { userId: "user-1", status: "accepted" },
        { userId: "user-3", status: "declined" },
        { userId: "user-6", status: "accepted" },
      ],
      notes: "Planetarium Vorstellung",
      photos: [],
      createdAt: new Date("2025-03-28"),
    },

    // GROUP 3 (Weekend Warriors): 0 Past, 1 Planned
    // Planned 1 - Custom activity
    {
      id: "activity-g3-planned-1",
      groupId: "group-3",
      customName: "Grillabend am See",
      date: new Date("2026-01-25T17:00:00"),
      status: "planned",
      attendees: ["user-1", "user-2", "user-5", "user-6"],
      participation: [
        { userId: "user-1", status: "accepted" },
        { userId: "user-2", status: "accepted" },
        { userId: "user-4", status: "declined" },
        { userId: "user-5", status: "accepted" },
        { userId: "user-6", status: "accepted" },
        { userId: "user-7", status: "no_response" },
      ],
      notes: "Jeder bringt etwas zum Grillen mit!",
      photos: [],
      createdAt: new Date("2026-01-15"),
    },
  ],
  posts: [
    // Group 1 posts
    {
      id: "post-1",
      groupId: "group-1",
      authorId: "user-1",
      content:
        "Heute war ein fantastischer Tag im Europa-Park! Die neuen Achterbahnen sind unglaublich. 🎢 #BesteDayEver",
      activityId: "activity-g1-planned-1",
      isPublic: true,
      likes: ["user-2", "user-5", "user-4"],
      createdAt: new Date("2026-01-16T20:30:00"),
    },
    {
      id: "post-2",
      groupId: "group-1",
      authorId: "user-2",
      content:
        "Wer hat Lust auf die Kletterhalle nächste Woche? Ich möchte unbedingt die neue Route ausprobieren! 🧗",
      isPublic: false,
      likes: ["user-1", "user-4"],
      createdAt: new Date("2026-01-15T14:00:00"),
    },
    {
      id: "post-3",
      groupId: "group-1",
      authorId: "user-5",
      content:
        "Die letzte Klettersession war mega! Hat jemand Fotos gemacht? 📸",
      activityId: "activity-g1-past-1",
      isPublic: true,
      likes: ["user-1", "user-2"],
      createdAt: new Date("2025-12-16T10:00:00"),
    },
    {
      id: "post-4",
      groupId: "group-1",
      authorId: "user-4",
      content:
        "Ich freue mich schon auf Phantasialand! Die Wettervorhersage sieht gut aus ☀️",
      activityId: "activity-g1-planned-2",
      isPublic: false,
      likes: ["user-5"],
      createdAt: new Date("2026-01-14T18:00:00"),
    },
    // Group 2 posts
    {
      id: "post-5",
      groupId: "group-2",
      authorId: "user-3",
      content:
        "Das Deutsche Museum hat eine neue Ausstellung eröffnet! Sehr empfehlenswert für alle Technikfans. 🔬",
      activityId: "activity-g2-past-1",
      isPublic: true,
      likes: ["user-1", "user-6", "user-7"],
      createdAt: new Date("2025-11-29T09:00:00"),
    },
    {
      id: "post-6",
      groupId: "group-2",
      authorId: "user-6",
      content:
        "Das Konzert gestern Abend war einfach magisch. Die Akustik in der Philharmonie ist einzigartig! 🎵",
      activityId: "activity-g2-past-2",
      isPublic: true,
      likes: ["user-3", "user-1"],
      createdAt: new Date("2025-11-11T21:00:00"),
    },
    {
      id: "post-7",
      groupId: "group-2",
      authorId: "user-1",
      content:
        "Die Hamburger Kunsthalle hat mich wieder begeistert. So viele Meisterwerke an einem Ort! 🎨",
      activityId: "activity-g2-past-3",
      isPublic: true,
      likes: ["user-3", "user-6"],
      createdAt: new Date("2025-10-21T16:00:00"),
    },
    {
      id: "post-8",
      groupId: "group-2",
      authorId: "user-3",
      content:
        "Wer hat Interesse an einem Museumsbesuch nächsten Monat? Ich suche noch nach Inspirationen! 🏛️",
      isPublic: false,
      likes: ["user-1"],
      createdAt: new Date("2026-01-13T11:00:00"),
    },
    // Group 3 posts
    {
      id: "post-9",
      groupId: "group-3",
      authorId: "user-2",
      content:
        "Der Grillabend am See wird episch! Ich bringe die Würstchen mit 🌭",
      activityId: "activity-g3-planned-1",
      isPublic: true,
      likes: ["user-1", "user-5", "user-6"],
      createdAt: new Date("2026-01-17T10:00:00"),
    },
    {
      id: "post-10",
      groupId: "group-3",
      authorId: "user-6",
      content:
        "Wer bringt die Musik mit zum Grillabend? Wir brauchen gute Vibes! 🎶",
      activityId: "activity-g3-planned-1",
      isPublic: false,
      likes: ["user-2", "user-5"],
      createdAt: new Date("2026-01-16T15:00:00"),
    },
    {
      id: "post-11",
      groupId: "group-3",
      authorId: "user-7",
      content:
        "Diese Gruppe macht einfach Spaß! Wann ist das nächste Event? 😊",
      isPublic: true,
      likes: ["user-1", "user-2", "user-4", "user-5"],
      createdAt: new Date("2026-01-12T12:00:00"),
    },
  ],
  userStats: new Map(),
  favoriteAttractions: [
    "attr-1", // Europa-Park Rust
    "attr-2", // Deutsches Museum München
    "attr-4", // Miniatur Wunderland Hamburg
    "attr-7", // Phantasialand Brühl
    "attr-11", // Neuschwanstein Schloss
  ],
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
