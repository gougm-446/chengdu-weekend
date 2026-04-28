import { places } from "@/lib/places";
import PlaceContent from "./PlaceContent";

export function generateStaticParams() {
  return places.map((p) => ({ id: p.id }));
}

export default function PlacePage() {
  return <PlaceContent />;
}
