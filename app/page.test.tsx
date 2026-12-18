import { render, screen, within } from "@testing-library/react";
import { HomeView } from "@/components/HomeView";

describe("Home page", () => {
  it("renders without crashing", () => {
    render(<HomeView data={[]} error={null} />);
    expect(screen.getByRole("main")).toBeInTheDocument();
  });

  it("renders one sample musician card inside main", () => {
    render(<HomeView data={[]} error={null} />);
    const main = screen.getByRole("main");
    expect(within(main).getAllByRole("article")).toHaveLength(1);
    expect(within(main).getByText("New musician 47")).toBeInTheDocument();
    expect(within(main).getByText("hard rock")).toBeInTheDocument();
    expect(
      within(main).getByRole("heading", { level: 3, name: "Bass" }),
    ).toBeInTheDocument();
    expect(within(main).getByText("Portland")).toBeInTheDocument();
    expect(within(main).getByText("Open to gigs")).toBeInTheDocument();
  });
});
