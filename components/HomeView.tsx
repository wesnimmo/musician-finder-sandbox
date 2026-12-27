import type { Database } from "@/types/supabase";
import { MusicianCard } from "@/components/ui/MusicianCard";

type MusicianSearchCard =
  Database["public"]["Views"]["musician_search_cards"]["Row"];

type HomeViewProps = {
  musicians: MusicianSearchCard[];
  error: string | null;
};

export function HomeView({ musicians, error }: HomeViewProps) {
  return (
    <main>
      {error && <p role="alert">{error}</p>}
      {musicians.map((m) => (
        <MusicianCard
          key={m.id}
          displayName={m.display_name ?? "Unnamed musician"}
          age={m.age}
          city={m.city ?? ""}
          instrument={m.instrument ?? ""}
          genre={m.genre ?? ""}
          availability={m.availability ?? ""}
        />
      ))}
    </main>
  );
}
