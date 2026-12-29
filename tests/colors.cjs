const { chromium } = require("playwright"),
  assert = require("assert");
(async () => {
  let b = await chromium.launch({
    ...(process.env.BROWSER_CHANNEL
      ? { channel: process.env.BROWSER_CHANNEL }
      : {}),
  });
  try {
    let p = await b.newPage();
    p.setDefaultTimeout(3500);
    p.on("pageerror", (e) => console.log(e.message));
    await p.goto(
      require("node:url").pathToFileURL(
        require("node:path").resolve(__dirname, "../index.html"),
      ).href,
    );
    await p.waitForSelector("#load:enabled");
    await p.click('#map [title$="/PetController.java"]');
    await p.click("#info [data-src]");
    await p.click("#pin");
    let result = await p.evaluate(() =>
      [...document.querySelectorAll("#dock .refkey b")].map((key, i) => {
        let n = [...document.querySelectorAll(".node[data-ref]")].find((x) =>
            x.innerText.startsWith("● " + (i + 1) + " "),
          ),
          line = document.querySelector(
            'path[data-ref="' + n.dataset.ref + '"]',
          ),
          c = getComputedStyle(key).color;
        return [
          c,
          getComputedStyle(n).borderTopColor,
          getComputedStyle(line).stroke,
          getComputedStyle(document.querySelector("#arrow" + i + " path")).fill,
        ];
      }),
    );
    console.log(result.length);
    assert(result.length === 8 && result.every((a) => new Set(a).size === 1));
    let row = p.locator("#dockCode .ref:has(.refmark + .refmark)").first();
    await row.locator("em").click();
    let k = await row.locator(".refmark").count();
    assert(k > 1);
    assert.equal(await p.locator(".node.lit").count(), k);
    assert.equal(await p.locator("path.lit").count(), k);
    await row.locator(".refmark").last().click();
    assert.equal(await p.locator(".node.lit").count(), 1);
    assert.equal(await p.locator("path.lit").count(), 1);
    console.log("PASS", k, await p.locator(".node.lit").innerText());
  } finally {
    await b.close();
  }
})();
