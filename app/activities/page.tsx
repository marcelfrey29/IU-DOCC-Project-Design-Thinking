"use client";

import { GroupSelectionModal } from "@/components/group-selection-modal";
import {
  FilterIcon,
  HeartFilledIcon,
  HeartIcon,
  PlusCircleIcon,
  SearchIcon,
} from "@/components/icons";
import { useApp } from "@/contexts/app-context";
import { Attraction } from "@/types/app";
import { Button } from "@heroui/button";
import { Card, CardBody, CardFooter, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Image } from "@heroui/image";
import { Input } from "@heroui/input";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/modal";
import { Select, SelectItem } from "@heroui/select";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

export default function ActivitiesPage() {
  const { state, setState } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredAttractions, setFilteredAttractions] = useState<Attraction[]>(
    [],
  );
  const [displayedAttractions, setDisplayedAttractions] = useState<
    Attraction[]
  >([]);
  const [itemsToShow, setItemsToShow] = useState(5);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Group selection modal states
  const [selectedAttractionForGroup, setSelectedAttractionForGroup] =
    useState<Attraction | null>(null);
  const {
    isOpen: isGroupModalOpen,
    onOpen: onGroupModalOpen,
    onClose: onGroupModalClose,
  } = useDisclosure();

  // Get unique categories and regions - memoized for performance
  const categories = useMemo(
    () => Array.from(new Set(state.attractions.map((a) => a.category))),
    [state.attractions],
  );
  const regions = useMemo(
    () => Array.from(new Set(state.attractions.map((a) => a.location))),
    [state.attractions],
  );

  // Apply filters
  useEffect(() => {
    let filtered = state.attractions;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (attraction) =>
          attraction.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          attraction.description
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          attraction.category.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Category filter
    if (selectedCategory) {
      filtered = filtered.filter((a) => a.category === selectedCategory);
    }

    // Region filter
    if (selectedRegion) {
      filtered = filtered.filter((a) => a.location === selectedRegion);
    }

    // Favorites filter
    if (showFavoritesOnly) {
      filtered = filtered.filter((a) =>
        state.favoriteAttractions.includes(a.id),
      );
    }

    setFilteredAttractions(filtered);
  }, [
    searchQuery,
    selectedCategory,
    selectedRegion,
    showFavoritesOnly,
    state.attractions,
    state.favoriteAttractions,
  ]);

  // Infinite scroll implementation using Intersection Observer
  useEffect(() => {
    setDisplayedAttractions(filteredAttractions.slice(0, itemsToShow));
  }, [filteredAttractions, itemsToShow]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          itemsToShow < filteredAttractions.length
        ) {
          setItemsToShow((prev) => prev + 5);
        }
      },
      { threshold: 0.1 },
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [itemsToShow, filteredAttractions.length]);

  const toggleFavorite = (attractionId: string) => {
    setState((prev) => {
      const isFavorite = prev.favoriteAttractions.includes(attractionId);
      return {
        ...prev,
        favoriteAttractions: isFavorite
          ? prev.favoriteAttractions.filter((id) => id !== attractionId)
          : [...prev.favoriteAttractions, attractionId],
      };
    });
  };

  const addToGroupIdeaStore = (attraction: Attraction) => {
    setSelectedAttractionForGroup(attraction);
    onGroupModalOpen();
  };

  const clearFilters = () => {
    setSelectedCategory("");
    setSelectedRegion("");
    setShowFavoritesOnly(false);
    onClose();
  };

  const hasActiveFilters =
    selectedCategory || selectedRegion || showFavoritesOnly;

  return (
    <div>
      <div className="top-0 sticky z-1000 bg-background -mx-4 px-4 pt-2 pb-2">
        <h1 className="text-2xl font-bold mb-1">Aktivitäten</h1>
        <div className="flex items-center gap-2 mb-2">
          <Input
            classNames={{
              base: "flex-1",
              inputWrapper: "h-12",
            }}
            placeholder="Aktivitäten suchen..."
            startContent={<SearchIcon className="text-default-400" size={20} />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button
            isIconOnly
            className="h-12 w-12"
            color={hasActiveFilters ? "primary" : "default"}
            variant={hasActiveFilters ? "solid" : "flat"}
            onPress={onOpen}
          >
            <FilterIcon size={20} />
          </Button>
        </div>

        {hasActiveFilters && (
          <div className="flex gap-2 flex-wrap mb-2">
            {selectedCategory && (
              <Chip onClose={() => setSelectedCategory("")} variant="flat">
                {selectedCategory}
              </Chip>
            )}
            {selectedRegion && (
              <Chip onClose={() => setSelectedRegion("")} variant="flat">
                {selectedRegion}
              </Chip>
            )}
            {showFavoritesOnly && (
              <Chip onClose={() => setShowFavoritesOnly(false)} variant="flat">
                Favoriten
              </Chip>
            )}
          </div>
        )}

        <div className="text-sm text-default-500">
          {filteredAttractions.length === 0
            ? "Keine Aktivitäten gefunden"
            : `Zeige ${displayedAttractions.length} von ${filteredAttractions.length} Aktivitäten`}
        </div>
      </div>
      <div className="flex flex-col gap-4 pb-4 mt-2">
        <div className="flex flex-col gap-4">
          {displayedAttractions.map((attraction) => {
            const isFavorite = state.favoriteAttractions.includes(
              attraction.id,
            );
            return (
              <Card key={attraction.id} className="w-full">
                <CardHeader className="p-0">
                  <Link
                    className="w-full"
                    href={`/activities/${attraction.id}`}
                  >
                    <Image
                      alt={attraction.name}
                      className="object-cover w-full"
                      src={attraction.images[0]}
                      height={250}
                    />
                  </Link>
                </CardHeader>
                <CardBody className="pb-2">
                  <Link href={`/activities/${attraction.id}`}>
                    <h3 className="text-lg font-semibold mb-1">
                      {attraction.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-2 mb-2">
                    <Chip size="sm" variant="flat">
                      {attraction.category}
                    </Chip>
                    <span className="text-sm text-default-500">
                      {attraction.location}
                    </span>
                  </div>
                  <p className="text-sm text-default-600 line-clamp-2">
                    {attraction.description}
                  </p>
                </CardBody>
                <CardFooter className="pt-0 flex justify-end gap-2">
                  <Button
                    isIconOnly
                    color={isFavorite ? "danger" : "default"}
                    size="sm"
                    variant="light"
                    onPress={() => toggleFavorite(attraction.id)}
                  >
                    {isFavorite ? (
                      <HeartFilledIcon size={20} />
                    ) : (
                      <HeartIcon size={20} />
                    )}
                  </Button>
                  <Button
                    isIconOnly
                    color="primary"
                    size="sm"
                    variant="light"
                    onPress={() => addToGroupIdeaStore(attraction)}
                  >
                    <PlusCircleIcon size={20} />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {itemsToShow < filteredAttractions.length && (
          <div
            ref={loadMoreRef}
            className="text-center text-sm text-default-400 py-4"
          >
            Weitere Aktivitäten werden geladen...
          </div>
        )}

        <Modal isOpen={isOpen} placement="bottom" onClose={onClose}>
          <ModalContent>
            <ModalHeader>Aktivitäten filtern</ModalHeader>
            <ModalBody>
              <Select
                label="Kategorie"
                placeholder="Alle Kategorien"
                selectedKeys={selectedCategory ? [selectedCategory] : []}
                onSelectionChange={(keys) => {
                  const selected = Array.from(keys)[0];
                  setSelectedCategory(selected ? String(selected) : "");
                }}
              >
                {categories.map((category) => (
                  <SelectItem key={category}>{category}</SelectItem>
                ))}
              </Select>
              <Select
                label="Region"
                placeholder="Alle Regionen"
                selectedKeys={selectedRegion ? [selectedRegion] : []}
                onSelectionChange={(keys) => {
                  const selected = Array.from(keys)[0];
                  setSelectedRegion(selected ? String(selected) : "");
                }}
              >
                {regions.map((region) => (
                  <SelectItem key={region}>{region}</SelectItem>
                ))}
              </Select>
              <Button
                color={showFavoritesOnly ? "primary" : "default"}
                variant={showFavoritesOnly ? "solid" : "flat"}
                onPress={() => setShowFavoritesOnly(!showFavoritesOnly)}
              >
                {showFavoritesOnly
                  ? "Zeige Favoriten"
                  : "Nur Favoriten anzeigen"}
              </Button>
            </ModalBody>
            <ModalFooter>
              <Button color="danger" variant="light" onPress={clearFilters}>
                Alle löschen
              </Button>
              <Button color="primary" onPress={onClose}>
                Filter anwenden
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>

        {selectedAttractionForGroup && (
          <GroupSelectionModal
            attractionId={selectedAttractionForGroup.id}
            attractionName={selectedAttractionForGroup.name}
            isOpen={isGroupModalOpen}
            onClose={onGroupModalClose}
          />
        )}
      </div>
    </div>
  );
}
