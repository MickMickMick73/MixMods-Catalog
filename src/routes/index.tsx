import { createFileRoute } from "@tanstack/react-router";
import { MixModsSite } from "@/components/site/MixModsSite";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <MixModsSite />;
}
