import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders portfolio landing content", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: /Sukanya Jana/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: /View My Work/i })
  ).toHaveAttribute("href", "#projects");
  expect(
    screen.getByRole("heading", { name: /My Skills/i })
  ).toBeInTheDocument();
});
