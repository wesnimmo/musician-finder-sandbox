import { render, screen, within } from "@testing-library/react";
import { HomeView } from "@/components/HomeView";

const fakeMusician = {
  id: "test-id-1",
  display_name: "Test Drummer",
  zip_code: "98101",
  avatar_url: null,
  primary_instrument_id: "inst-1",
  primary_genre_id: "genre-1",
  age: 30,
  city: "Seattle",
  instrument: "Drums",
  genre: "jazz",
  availability: "open_to_gigs",
};

describe("Home page", () => {
  it("renders without crashing", () => {
    render(<HomeView musicians={[]} error={null} />);
    expect(screen.getByRole("main")).toBeInTheDocument();
  });

  it("renders one card per musician passed in", () => {
    render(<HomeView musicians={[fakeMusician]} error={null} />);
    const main = screen.getByRole("main");

    expect(within(main).getAllByRole("article")).toHaveLength(1);
    expect(within(main).getByText(/Test Drummer/)).toBeInTheDocument();
    expect(within(main).getByText("Seattle")).toBeInTheDocument();
    expect(within(main).getByText("jazz")).toBeInTheDocument();
    expect(
      within(main).getByRole("heading", { level: 3, name: "Drums" }),
    ).toBeInTheDocument();
  });

  it("renders no cards when there are no musicians", () => {
    render(<HomeView musicians={[]} error={null} />);
    const main = screen.getByRole("main");
    expect(within(main).queryAllByRole("article")).toHaveLength(0);
  });
});