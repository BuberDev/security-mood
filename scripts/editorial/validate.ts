import fs from "node:fs";
import path from "node:path";

import { editorialArticleSchema, type EditorialArticle } from "../../lib/editorial-article";
import { inspectLocalImage, inspectRemoteImage } from "../../lib/public-image";
import { products } from "../../lib/site-data";
import { isApprovedPrimarySource } from "./sources";

const projectRoot = path.resolve(import.meta.dirname, "../..");
const contentDirectory = path.join(projectRoot, "content", "articles");

function wordCount(value: string) {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

function articleImagePaths(article: EditorialArticle) {
  return [
    article.heroImage,
    ...Object.values(article.locales).flatMap((content) =>
      content.sections.flatMap((section) => (section.image ? [section.image.src] : []))
    ),
  ];
}

async function validateArticleImages(article: EditorialArticle) {
  const failures: string[] = [];
  for (const imagePath of [...new Set(articleImagePaths(article))]) {
    if (/^https?:\/\//i.test(imagePath)) {
      const remoteFailure = await inspectRemoteImage(imagePath);
      if (remoteFailure) failures.push(remoteFailure);
      continue;
    }
    const localFailure = inspectLocalImage(imagePath);
    if (localFailure) failures.push(localFailure);
  }
  return failures;
}

function validateEditorialRules(article: EditorialArticle) {
  const failures: string[] = [];
  const productIds = new Set(products.map((product) => product.id));

  if (!article.productIds.every((id) => productIds.has(id))) failures.push("contains an unknown productId");
  if (new Date(article.updatedAt) < new Date(article.publishedAt)) failures.push("updatedAt precedes publishedAt");
  const heroImageFailure = inspectLocalImage(article.heroImage);
  if (heroImageFailure) failures.push(`hero ${heroImageFailure}`);

  for (const locale of ["en", "pl"] as const) {
    const content = article.locales[locale];
    const sourceIds = new Set(content.sources.map((source) => source.id));
    const prose = [content.quickAnswer, content.methodology, ...content.sections.flatMap((section) => [section.answer, ...section.paragraphs, ...(section.bullets ?? [])]), ...content.faq.flatMap((item) => [item.question, item.answer])].join(" ");
    if (wordCount(prose) < 700) failures.push(`${locale} has fewer than 700 words`);
    if (new Set(content.sources.map((source) => source.url)).size < 3) failures.push(`${locale} has fewer than 3 unique sources`);
    const rejectedHosts = content.sources
      .filter((source) => !isApprovedPrimarySource(source.url))
      .map((source) => new URL(source.url).hostname);
    if (rejectedHosts.length) failures.push(`${locale} contains sources outside the primary-source allowlist: ${[...new Set(rejectedHosts)].join(", ")}`);
    const sectionImages = content.sections.flatMap((section) => (section.image ? [section.image.src] : []));
    if (sectionImages.length < 2) failures.push(`${locale} has fewer than 2 section images`);
    if (new Set(sectionImages).size < 2) failures.push(`${locale} must use at least 2 distinct section images`);
    for (const section of content.sections) {
      if (!section.sourceIds.every((id) => sourceIds.has(id))) failures.push(`${locale}/${section.id} references an unknown source`);
      if (section.image) {
        const imageFailure = inspectLocalImage(section.image.src);
        if (imageFailure) failures.push(`${locale}/${section.id} ${imageFailure}`);
      }
    }
  }

  if (failures.length) throw new Error(`${article.slug}:\n- ${failures.join("\n- ")}`);
}

async function verifySources(article: EditorialArticle) {
  const urls = [...new Set(Object.values(article.locales).flatMap((locale) => locale.sources.map((source) => source.url)))];
  for (const url of urls) {
    const response = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(15_000), headers: { "User-Agent": "SecurityMoodEditorialValidator/1.0" } });
    if ([401, 403, 429].includes(response.status) && isApprovedPrimarySource(url)) {
      console.warn(`! Source is present but blocks automated validation (${response.status}): ${url}`);
      continue;
    }
    if (!response.ok) throw new Error(`Source check failed (${response.status}): ${url}`);
  }
}

async function main() {
  const slugOptionIndex = process.argv.indexOf("--slug");
  const requestedSlug = slugOptionIndex >= 0 ? process.argv[slugOptionIndex + 1] : undefined;
  if (slugOptionIndex >= 0 && (!requestedSlug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(requestedSlug))) {
    throw new Error("--slug must be followed by a valid article slug.");
  }

  const allFiles = fs.readdirSync(contentDirectory).filter((fileName) => fileName.endsWith(".json"));
  const files = requestedSlug ? allFiles.filter((fileName) => fileName === `${requestedSlug}.json`) : allFiles;
  if (!files.length) throw new Error("No editorial article files found.");
  if (requestedSlug && files.length !== 1) throw new Error(`No article found for slug: ${requestedSlug}`);

  for (const fileName of files) {
    const raw = JSON.parse(fs.readFileSync(path.join(contentDirectory, fileName), "utf8")) as unknown;
    const article = editorialArticleSchema.parse(raw);
    if (`${article.slug}.json` !== fileName) throw new Error(`${fileName}: filename must match slug`);
    validateEditorialRules(article);
    const imageFailures = await validateArticleImages(article);
    if (imageFailures.length) throw new Error(`${article.slug}:\n- ${imageFailures.join("\n- ")}`);
    if (process.argv.includes("--network")) await verifySources(article);
    console.log(`✓ ${article.slug} (${article.locales.en.sources.length} EN sources, ${article.locales.pl.sources.length} PL sources)`);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
