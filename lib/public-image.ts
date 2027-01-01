import fs from "node:fs";
import path from "node:path";

export type PublicImageSize = {
  width: number;
  height: number;
};

const projectRoot = process.cwd();

function readUInt16BE(buffer: Buffer, offset: number) {
  return buffer.readUInt16BE(offset);
}

function jpegSize(buffer: Buffer): PublicImageSize | null {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < buffer.length) {
    if (buffer[offset] !== 0xff) return null;
    const marker = buffer[offset + 1];
    const length = readUInt16BE(buffer, offset + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { height: readUInt16BE(buffer, offset + 5), width: readUInt16BE(buffer, offset + 7) };
    }
    offset += 2 + length;
  }
  return null;
}

function pngSize(buffer: Buffer): PublicImageSize | null {
  if (buffer.length < 24 || buffer.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") return null;
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

function webpSize(buffer: Buffer): PublicImageSize | null {
  if (buffer.length < 30 || buffer.subarray(0, 4).toString() !== "RIFF" || buffer.subarray(8, 12).toString() !== "WEBP") {
    return null;
  }
  const chunk = buffer.subarray(12, 16).toString();
  if (chunk === "VP8X" && buffer.length >= 30) {
    const width = 1 + buffer.readUIntLE(24, 3);
    const height = 1 + buffer.readUIntLE(27, 3);
    return { width, height };
  }
  if (chunk === "VP8 " && buffer.length >= 30) {
    return { width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff };
  }
  if (chunk === "VP8L" && buffer.length >= 25) {
    const bits = buffer.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  return null;
}

function gifSize(buffer: Buffer): PublicImageSize | null {
  if (buffer.length < 10) return null;
  const header = buffer.subarray(0, 6).toString();
  if (header !== "GIF87a" && header !== "GIF89a") return null;
  return { width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8) };
}

function svgSize(contents: string): PublicImageSize | null {
  const viewBox = contents.match(/viewBox\s*=\s*["']\s*([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\s*["']/i);
  if (viewBox) {
    const width = Number(viewBox[3]);
    const height = Number(viewBox[4]);
    if (width > 0 && height > 0) return { width, height };
  }
  const width = Number(contents.match(/\bwidth\s*=\s*["']\s*([0-9.]+)/i)?.[1]);
  const height = Number(contents.match(/\bheight\s*=\s*["']\s*([0-9.]+)/i)?.[1]);
  if (width > 0 && height > 0) return { width, height };
  return null;
}

export function resolvePublicAssetPath(assetPath: string) {
  if (!assetPath.startsWith("/") || assetPath.startsWith("//") || assetPath.includes("..")) return null;
  return path.join(projectRoot, "public", assetPath.slice(1));
}

export function getPublicImageSize(assetPath: string): PublicImageSize {
  const filePath = resolvePublicAssetPath(assetPath);
  if (!filePath || !fs.existsSync(filePath)) return { width: 1600, height: 900 };

  const buffer = fs.readFileSync(filePath);
  const extension = path.extname(filePath).toLowerCase();
  const size =
    extension === ".svg"
      ? svgSize(buffer.toString("utf8"))
      : jpegSize(buffer) ?? pngSize(buffer) ?? webpSize(buffer) ?? gifSize(buffer);

  if (!size || size.width <= 0 || size.height <= 0) return { width: 1600, height: 900 };
  return size;
}

const RAW_AMPERSAND = /&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/;

export function inspectLocalImage(assetPath: string): string | null {
  const filePath = resolvePublicAssetPath(assetPath);
  if (!filePath) return `image path is not a safe public path: ${assetPath}`;
  if (!fs.existsSync(filePath)) return `image does not exist: ${assetPath}`;

  const buffer = fs.readFileSync(filePath);
  if (!buffer.length) return `image file is empty: ${assetPath}`;

  const extension = path.extname(filePath).toLowerCase();
  if (extension === ".svg") {
    const contents = buffer.toString("utf8");
    if (!/<svg[\s>]/i.test(contents)) return `image is not a valid SVG: ${assetPath}`;
    if (RAW_AMPERSAND.test(contents)) return `SVG is not well-formed XML (unescaped &): ${assetPath}`;
    if (!svgSize(contents)) return `SVG is missing usable dimensions: ${assetPath}`;
    return null;
  }

  const size = jpegSize(buffer) ?? pngSize(buffer) ?? webpSize(buffer) ?? gifSize(buffer);
  if (!size) return `image is not a readable PNG, JPEG, WebP, or GIF: ${assetPath}`;
  if (size.width <= 0 || size.height <= 0) return `image has invalid dimensions: ${assetPath}`;
  return null;
}

export async function inspectRemoteImage(url: string): Promise<string | null> {
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(15_000),
      headers: { "User-Agent": "SecurityMoodEditorialValidator/1.0" },
    });
    if (!response.ok) return `remote image failed (${response.status}): ${url}`;
    const contentType = response.headers.get("content-type") ?? "";
    if (contentType && !contentType.startsWith("image/") && !contentType.includes("svg")) {
      return `remote image has non-image content type (${contentType}): ${url}`;
    }
    const buffer = Buffer.from(await response.arrayBuffer());
    if (!buffer.length) return `remote image is empty: ${url}`;
    return null;
  } catch (error) {
    const message = error instanceof Error ? error.message : "request failed";
    return `remote image could not be fetched (${message}): ${url}`;
  }
}
