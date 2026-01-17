"use client";

import { useApp } from "@/contexts/app-context";
import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Divider } from "@heroui/divider";
import { Image } from "@heroui/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  BackIcon,
  HeartFilledIcon,
  HeartIcon,
  LocationIcon,
  PlusCircleIcon,
  StarIcon,
} from "@/components/icons";

export default function ActivityDetailPage() {
  const { id } = useParams();
  const { state, setState } = useApp();

  const attraction = state.attractions.find((a) => a.id === id);
  const isFavorite = state.favoriteAttractions.includes(String(id));

  if (!attraction) {
    return (
      <div className="flex flex-col gap-4 items-center justify-center min-h-[50vh]">
        <h1 className="text-2xl font-bold">Activity Not Found</h1>
        <p className="text-default-500">
          The activity you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/activities">
          <Button color="primary">Back to Activities</Button>
        </Link>
      </div>
    );
  }

  const toggleFavorite = () => {
    setState((prev) => {
      const isFav = prev.favoriteAttractions.includes(attraction.id);
      return {
        ...prev,
        favoriteAttractions: isFav
          ? prev.favoriteAttractions.filter((id) => id !== attraction.id)
          : [...prev.favoriteAttractions, attraction.id],
      };
    });
  };

  const addToGroupIdeaStore = () => {
    // PROTOTYPE: Using alert for simplicity
    // TODO: Replace with toast notification or modal in production
    alert(
      `Adding "${attraction.name}" to group idea store. In the full app, you would select which group to add this to.`,
    );
  };

  const bookActivity = () => {
    // PROTOTYPE: Using alert for simplicity
    // TODO: Replace with toast notification and booking flow in production
    alert(
      `Booking "${attraction.name}". In the full app, this would open a booking flow with date/time selection and payment.`,
    );
  };

  return (
    <div className="flex flex-col gap-4 pb-4">
      <div className="relative">
        <Image
          alt={attraction.name}
          className="object-cover w-full h-64"
          src={attraction.images[0]}
        />
        <div className="absolute top-4 left-4">
          <Link href="/activities">
            <Button
              isIconOnly
              className="bg-background/80 backdrop-blur-sm"
              size="sm"
              variant="flat"
            >
              <BackIcon className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-start gap-2">
          <h1 className="text-2xl font-bold">{attraction.name}</h1>
          <div className="flex gap-2">
            <Button
              isIconOnly
              color={isFavorite ? "danger" : "default"}
              size="sm"
              variant="flat"
              onPress={toggleFavorite}
            >
              {isFavorite ? (
                <HeartFilledIcon size={22} />
              ) : (
                <HeartIcon size={22} />
              )}
            </Button>
            <Button
              isIconOnly
              color="primary"
              size="sm"
              variant="flat"
              onPress={addToGroupIdeaStore}
            >
              <PlusCircleIcon size={22} />
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Chip color="primary" variant="flat">
            {attraction.category}
          </Chip>
          <Chip variant="flat">
            <div className="flex items-center gap-1">
              <LocationIcon className="w-4 h-4" />
              {attraction.location}
            </div>
          </Chip>
          <Chip variant="flat">
            <div className="flex items-center gap-1">
              <StarIcon className="w-4 h-4" />
              {attraction.rating}
            </div>
          </Chip>
          <Chip variant="flat">{attraction.priceRange}</Chip>
        </div>

        <Divider />

        <div>
          <h2 className="text-lg font-semibold mb-2">About</h2>
          <p className="text-default-600">{attraction.description}</p>
        </div>

        {attraction.operatingHours && (
          <>
            <Divider />
            <div>
              <h2 className="text-lg font-semibold mb-2">Operating Hours</h2>
              <p className="text-default-600">{attraction.operatingHours}</p>
            </div>
          </>
        )}

        {attraction.features.length > 0 && (
          <>
            <Divider />
            <div>
              <h2 className="text-lg font-semibold mb-2">Features</h2>
              <div className="flex flex-wrap gap-2">
                {attraction.features.map((feature, index) => (
                  <Chip key={index} size="sm" variant="bordered">
                    {feature}
                  </Chip>
                ))}
              </div>
            </div>
          </>
        )}

        <Divider />

        <div className="flex gap-2">
          <Button className="flex-1" color="primary" onPress={bookActivity}>
            Book Now
          </Button>
          <Button
            className="flex-1"
            variant="bordered"
            onPress={addToGroupIdeaStore}
          >
            Add to Ideas
          </Button>
        </div>
      </div>
    </div>
  );
}
