import React from "react";
import { fireEvent, render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom";
import ExternalStyles from "../../components/ExternalStyles";

const findStylesheet = (container: HTMLElement) =>
  container.querySelector<HTMLLinkElement>('link[href="/css/all.css"]');

describe(`ExternalStyles`, () => {
  it(`applies the Font Awesome stylesheet after mount`, () => {
    const { container } = render(<ExternalStyles />);

    expect(findStylesheet(container)).toHaveAttribute("media", "all");
  });

  it(`applies the Font Awesome stylesheet when the load event fires`, () => {
    const { container } = render(<ExternalStyles />);
    const link = findStylesheet(container);

    if (!link) {
      throw new Error("Font Awesome stylesheet link not found");
    }

    link.media = "print";
    fireEvent.load(link);

    expect(link).toHaveAttribute("media", "all");
  });
});
