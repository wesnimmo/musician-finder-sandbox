import { HomeView } from "@/components/HomeView";
import { searchMusicians } from "@/app/actions/searchMusicians";

export default async function Home() {
  let musicians: Awaited<ReturnType<typeof searchMusicians>> = [];
  let error: string | null = null;

  try {
    musicians = await searchMusicians({ zip: "97201" });
  } catch (e) {
    error = e instanceof Error ? e.message : "Search failed";
  }

  return <HomeView musicians={musicians} error={error} />;
}