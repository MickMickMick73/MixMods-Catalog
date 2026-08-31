import { createFileRoute } from "@tanstack/react-router";
import { KitApp } from "@/components/catalog/KitApp";

export const Route = createFileRoute("/kit")({ component: KitPage });

function KitPage() {
  return <KitApp />;
}
