import React from "react";
import { render, fireEvent, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Modal from "react-modal";
import Pricing from "./Pricing";

// react-modal needs an app element when running under jsdom.
beforeAll(() => {
  Modal.setAppElement(document.body);
});

afterEach(cleanup);

describe("Pricing", () => {
  it("renders the Pricing heading", () => {
    const { getByText } = render(<Pricing />);
    expect(getByText("Pricing")).toBeInTheDocument();
  });

  it("renders a Docs and specs link to the repo", () => {
    const { getByText } = render(<Pricing />);
    const link = getByText("Docs and specs");
    expect(link).toBeInTheDocument();
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute(
      "href",
      "https://github.com/amit1463/react-shopping-cart"
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  it("does not render the Cedar Dynos modal until the button is clicked", () => {
    const { queryByText } = render(<Pricing />);
    expect(queryByText("Cedar Dynos")).not.toBeInTheDocument();
  });

  it("opens the Cedar Dynos modal when the button is clicked", () => {
    const { getByText, queryByText } = render(<Pricing />);
    fireEvent.click(getByText("Show Cedar Dynos"));
    expect(queryByText("Cedar Dynos")).toBeInTheDocument();
  });

  it("closes the Cedar Dynos modal when the close button is clicked", () => {
    const { getByText, queryByText } = render(<Pricing />);
    fireEvent.click(getByText("Show Cedar Dynos"));
    expect(queryByText("Cedar Dynos")).toBeInTheDocument();
    fireEvent.click(getByText("x"));
    expect(queryByText("Cedar Dynos")).not.toBeInTheDocument();
  });
});
