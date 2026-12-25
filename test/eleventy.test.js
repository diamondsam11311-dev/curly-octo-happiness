const assert = require("node:assert/strict");
const { test } = require("node:test");
const configureEleventy = require("../.eleventy.js");

function getEleventyConfig(baseurl) {
  const previousBaseurl = process.env.BASEURL;

  if (baseurl === undefined) {
    delete process.env.BASEURL;
  } else {
    process.env.BASEURL = baseurl;
  }

  try {
    return configureEleventy({
      addPassthroughCopy() {},
      addWatchTarget() {},
      setWatchThrottleWaitTime() {},
    });
  } finally {
    if (previousBaseurl === undefined) {
      delete process.env.BASEURL;
    } else {
      process.env.BASEURL = previousBaseurl;
    }
  }
}

test("uses the root path prefix when BASEURL is not set", () => {
  assert.equal(getEleventyConfig(undefined).pathPrefix, "/");
});

test("uses BASEURL as the path prefix for a nested deployment", () => {
  assert.equal(getEleventyConfig("/docs").pathPrefix, "/docs");
});

test("uses the root path prefix when BASEURL is empty", () => {
  assert.equal(getEleventyConfig("").pathPrefix, "/");
});
