"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const site = path.resolve(__dirname, "..", "docs");
const read = (name) => fs.readFileSync(path.join(site, name), "utf8");
const { window: { DISCLOSURE_DATA: data } } = vm.runInNewContext(
  read("policy-data.js") + "\n({ window })", { window: {} }
);
const ids = (rows, key) => new Set(rows.map(key));
const isHttps = (value) => new URL(value).protocol === "https:";

test("snapshot identifiers and source references are consistent", () => {
  const journals = ids(data.journals, (row) => row[0]);
  const policies = ids(data.policies, (row) => row[0]);
  assert.equal(journals.size, data.journals.length);
  assert.equal(policies.size, data.policies.length);
  assert.equal(ids(data.journals, (row) => row[1]).size, 5);
  assert.match(data.date, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Date(data.date).toISOString().slice(0, 10), data.date);
  assert.ok(journals.has("PLOS Biology"));
  assert.ok(journals.has("Environmental Data Science"));
  for (const [id, , url] of data.policies) {
    assert.ok(isHttps(url), id);
    assert.ok(Object.hasOwn(data.maps, id), id);
  }
  for (const [name, , , home, primary, other, instructions] of data.journals) {
    assert.ok(policies.has(primary), name);
    assert.ok(!other || policies.has(other), name);
    assert.ok(isHttps(home) && isHttps(instructions), name);
  }
});

test("task mappings refer to known tasks and supported statuses", () => {
  const tasks = ids(data.tasks, (row) => row.id);
  const policies = ids(data.policies, (row) => row[0]);
  assert.equal(tasks.size, 40);
  assert.equal(data.tasks.length, tasks.size);
  assert.equal(ids(data.tasks, (row) => row.macro).size, 8);
  assert.ok(data.tasks.some(({ id, label }) => id === "W6" && label === "Translation"));
  for (const [policy, map] of Object.entries(data.maps)) {
    assert.ok(policies.has(policy), policy);
    for (const [task, code] of Object.entries(map)) {
      assert.ok(tasks.has(task), task);
      assert.match(code, /^\u2713[RCOEPU]$/);
    }
  }
  assert.equal(data.maps.P02.W6, "\u2713O");
});

test("local asset links work from a project site subpath", () => {
  for (const page of ["index.html", "methodology.html"]) {
    const html = read(page);
    for (const [, target] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(https:|#)/.test(target)) continue;
      assert.ok(!target.startsWith("/"), page + ": " + target);
      const asset = path.resolve(site, target);
      assert.ok(asset.startsWith(site + path.sep), page + ": " + target);
      assert.ok(fs.existsSync(asset), page + ": " + target);
    }
  }
  assert.ok(fs.existsSync(path.join(site, ".nojekyll")));
});