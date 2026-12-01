import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { inflateSync } from "node:zlib";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { themes } from "@app/store/theme.store";
import { PlanFeiView } from "./plan-fei.view";

const ARTWORK_URL = "/images/plan-fei.png";
const ARTWORK_PATH = resolve(process.cwd(), "public/images/plan-fei.png");

const classList = (element: Element): string[] =>
  (element.getAttribute("class") ?? "").split(/\s+/).filter(Boolean);

const getWrapper = (container: HTMLElement): HTMLElement =>
  container.firstElementChild as HTMLElement;

const getHeading = (): HTMLElement => screen.getByRole("heading", { level: 1 });

const getArtwork = (container: HTMLElement): HTMLImageElement => {
  const artwork = container.querySelector("img");
  if (!artwork) throw new Error("the page renders no artwork");
  return artwork;
};

interface DecodedPng {
  width: number;
  height: number;
  hasAlphaChannel: boolean;
  alphaAt: (x: number, y: number) => number;
}

/**
 * Reads an 8-bit truecolour+alpha PNG by hand: jsdom decodes no images, and the
 * artwork being a cut-out (transparent, not a white box) is what is under test.
 */
const decodePng = (bytes: Buffer): DecodedPng => {
  let offset = 8;
  let width = 0;
  let height = 0;
  let colorType = 0;
  const compressed: Buffer[] = [];

  while (offset + 8 <= bytes.length) {
    const length = bytes.readUInt32BE(offset);
    const type = bytes.toString("ascii", offset + 4, offset + 8);
    const chunk = bytes.subarray(offset + 8, offset + 8 + length);

    if (type === "IHDR") {
      width = chunk.readUInt32BE(0);
      height = chunk.readUInt32BE(4);
      colorType = chunk.readUInt8(9);
    }
    if (type === "IDAT") compressed.push(chunk);

    offset += length + 12;
  }

  const bytesPerPixel = 4; // colour type 6 is 8-bit RGBA
  const stride = width * bytesPerPixel;
  const raw = inflateSync(Buffer.concat(compressed));
  const rows: Buffer[] = [];
  let cursor = 0;
  let above = Buffer.alloc(stride);

  for (let y = 0; y < height; y += 1) {
    const filter = raw[cursor];
    const filtered = raw.subarray(cursor + 1, cursor + 1 + stride);
    cursor += stride + 1;
    const row = Buffer.alloc(stride);

    for (let i = 0; i < stride; i += 1) {
      const left = i >= bytesPerPixel ? row[i - bytesPerPixel] : 0;
      const up = above[i];
      const upLeft = i >= bytesPerPixel ? above[i - bytesPerPixel] : 0;
      const value = filtered[i];

      if (filter === 1) row[i] = (value + left) & 0xff;
      else if (filter === 2) row[i] = (value + up) & 0xff;
      else if (filter === 3) row[i] = (value + ((left + up) >> 1)) & 0xff;
      else if (filter === 4) {
        const estimate = left + up - upLeft;
        const distanceLeft = Math.abs(estimate - left);
        const distanceUp = Math.abs(estimate - up);
        const distanceUpLeft = Math.abs(estimate - upLeft);
        const predictor =
          distanceLeft <= distanceUp && distanceLeft <= distanceUpLeft
            ? left
            : distanceUp <= distanceUpLeft
              ? up
              : upLeft;
        row[i] = (value + predictor) & 0xff;
      } else row[i] = value;
    }

    rows.push(row);
    above = row;
  }

  return {
    width,
    height,
    hasAlphaChannel: colorType === 6 || colorType === 4,
    alphaAt: (x, y) => rows[y][x * bytesPerPixel + 3],
  };
};

describe("PlanFeiView", () => {
  it("shows the heading 'Plan fei' and no other text", () => {
    const { container } = render(<PlanFeiView />);

    expect(getHeading().textContent).toBe("Plan fei");
    expect(container.textContent).toBe("Plan fei");
    expect(classList(getHeading())).toEqual(
      expect.arrayContaining(["font-primary-black", "text-font"])
    );
  });

  it("layers the heading over the artwork, centred on it", () => {
    const { container } = render(<PlanFeiView />);
    const wrapper = getWrapper(container);
    const artwork = getArtwork(container);
    const heading = getHeading();

    // jsdom has no layout engine, so the guarantee is pinned on the classes that produce it:
    // a clipping wrapper, artwork filling it from the centre, and a heading absolutely
    // centred on top of it.
    expect(classList(wrapper)).toEqual(
      expect.arrayContaining(["relative", "h-full", "overflow-hidden"])
    );
    expect(classList(artwork)).toEqual(
      expect.arrayContaining([
        "absolute",
        "inset-0",
        "m-auto",
        "h-full",
        "w-auto",
        "max-w-none",
      ])
    );
    expect(classList(heading)).toEqual(
      expect.arrayContaining([
        "absolute",
        "left-1/2",
        "top-[70%]",
        "-translate-x-1/2",
        "-translate-y-1/2",
      ])
    );

    // Both are positioned, so paint order is DOM order: the heading must come after the
    // artwork, or the robot would paint over the text.
    expect(wrapper.firstElementChild).toBe(artwork);
    expect(wrapper.lastElementChild).toBe(heading);
  });

  it("serves the artwork as a transparent cut-out at /images/plan-fei.png", () => {
    const { container } = render(<PlanFeiView />);
    const artwork = getArtwork(container);

    expect(artwork.getAttribute("src")).toBe(ARTWORK_URL);
    expect(artwork.getAttribute("alt")).toBe("");
    expect(artwork.getAttribute("aria-hidden")).toBe("true");

    const image = decodePng(readFileSync(ARTWORK_PATH));

    expect(image.width).toBeGreaterThan(0);
    expect(image.height).toBeGreaterThan(0);
    expect(image.hasAlphaChannel).toBe(true);
    expect([
      image.alphaAt(0, 0),
      image.alphaAt(image.width - 1, 0),
      image.alphaAt(0, image.height - 1),
      image.alphaAt(image.width - 1, image.height - 1),
    ]).toEqual([0, 0, 0, 0]);
  });

  it("takes its colours from the app's theme tokens under every theme, never a literal", () => {
    for (const theme of themes) {
      const { container, unmount } = render(
        <div className={theme}>
          <PlanFeiView />
        </div>
      );

      const classes = Array.from(container.querySelectorAll("*")).flatMap(
        (element) => classList(element)
      );

      // The heading is layered over the artwork, so its legibility rests entirely on the
      // plate and ink following the theme: a literal (a hex, an rgb, a fixed bg-white or
      // text-black) would break the dark-family themes.
      expect(
        classes.filter((name) => /#|rgb\(|^bg-white$|^text-black$/.test(name))
      ).toEqual([]);
      expect(classList(getHeading())).toEqual(
        expect.arrayContaining([
          "font-primary-black",
          "text-font",
          "bg-elevation-surface-overlay",
        ])
      );
      expect(getArtwork(container).getAttribute("src")).toBe(ARTWORK_URL);

      unmount();
    }
  });
});
