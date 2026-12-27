import { render, screen } from "@testing-library/react";
import { MusicianCard } from "@/components/ui/MusicianCard";

const props = {
  displayName: "New musician",
  age: 47,
  genre: "hard rock",
  city: "Portland",
  instrument: "Bass",
  availability: "Open to gigs",
};

describe("MusicianCard", () => {
  it("shows the name and age together", () => {
    render(<MusicianCard {...props} />);
    expect(screen.getByText("New musician 47")).toBeInTheDocument();
  });

  it("shows the name without an age when age is missing", () => {
    render(<MusicianCard {...props} age={null} />);
    expect(screen.getByText("New musician")).toBeInTheDocument();
    expect(
      screen.getByRole("article", { name: "New musician, Bass" }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/null/)).not.toBeInTheDocument();
  });

  it("shows genre, instrument, city and availability", () => {
    render(<MusicianCard {...props} />);
    expect(screen.getByText("hard rock")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Bass" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Portland")).toBeInTheDocument();
    expect(screen.getByText("Open to gigs")).toBeInTheDocument();
  });

  it("colors availability with the Success/500 token", () => {
    render(<MusicianCard {...props} />);
    expect(screen.getByText("Open to gigs")).toHaveClass("text-success-500");
  });

  it("draws the photo as a plain box, with no image", () => {
    render(<MusicianCard {...props} />);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});
