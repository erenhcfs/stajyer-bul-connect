import test from "node:test";
import assert from "node:assert/strict";
import { STATIC_BLOG_POSTS } from "../src/lib/blog-posts.ts";

test("editorial blog ships forty-two unique, indexable articles", () => {
  assert.equal(STATIC_BLOG_POSTS.length, 42);
  assert.equal(new Set(STATIC_BLOG_POSTS.map((post) => post.slug)).size, 42);
  for (const post of STATIC_BLOG_POSTS) {
    assert.equal(post.published, true);
    assert.ok(post.title.length > 20);
    assert.ok(post.seo_description && post.seo_description.length <= 180);
    assert.ok(post.content.length > 700);
  }
});

test("current wage article uses the official 2027 figure and transparent calculations", () => {
  const article = STATIC_BLOG_POSTS.find(
    (post) => post.slug === "2027-asgari-ucret-mesem-maasi-belli-oldu",
  );
  assert.ok(article);
  assert.match(article.content, /36\.521,10/);
  assert.match(article.content, /10\.956,33/);
  assert.match(article.content, /18\.260,55/);
  assert.ok(article.sources?.some((source) => source.url.includes("csgb.gov.tr")));
});

test("MESEM article keeps the official wage and calculation context", () => {
  const article = STATIC_BLOG_POSTS.find(
    (post) => post.slug === "2027-mesem-maaslari-ne-kadar-olacak",
  );
  assert.ok(article);
  assert.match(article.content, /36\.521,10/);
  assert.match(article.content, /mevcut oranlarla yapılmış hesaplamadır/i);
  assert.ok(article.sources?.some((source) => source.url.includes("csgb.gov.tr")));
  assert.ok(article.sources?.some((source) => source.url.includes("meb.gov.tr")));
});
