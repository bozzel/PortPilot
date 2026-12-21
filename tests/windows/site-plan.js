const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { _electron: electron } = require("playwright");

const root = path.resolve(__dirname, "../../windows");
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "portpilot-site-plan-"));
const executablePath = process.env.PORTPILOT_ELECTRON || require(path.join(root, "node_modules/electron"));

async function start() {
  const app = await electron.launch({
    executablePath,
    args: [root, ...(process.platform === "linux" ? ["--no-sandbox"] : [])],
    env: { ...process.env, PORTPILOT_TEST_PROFILE: profile },
  });
  const page = await app.firstWindow();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    await page.waitForFunction(() => typeof S !== "undefined" && !S.loading);
    await page.setViewportSize({ width: 1600, height: 1000 });
    return { app, page, errors };
  } catch (error) {
    await app.close();
    throw new Error(errors.join("\n") || error.message);
  }
}

async function run() {
  let session = await start();
  try {
    const { page } = session;
    await page.selectOption("#ppLanguage", "en");
    await page.locator('input[name="nsMode"][value="demo"]').check();
    await page.click('[data-act="nsgo"]');
    await page.click("#tabPlan");
    await page.click('[data-act="demo"]');
    await page.click('[data-act="limlater"]');
    const addresses = await page.evaluate(() => {
      const setup = S.setups[S.curSetup];
      const controller = setup.boxes.find(box => box.id === "falcon");
      const addresses = (cascadeOnPort) => Array.from({ length: 5 }, (_, i) =>
        xlightsStringAddress({ port: 17, smart: "1", cascade: 2, cascadeOnPort }, i));
      return [
        matchXLightsPort(setup, controller, xlightsStringAddress({ port: 2, smart: "0" }, 0)),
        matchXLightsPort(setup, controller, xlightsStringAddress({ port: 17, smart: "1" }, 0)),
        matchXLightsPort(setup, controller, xlightsStringAddress({ port: 17, smart: "2" }, 0)),
        addresses(false), addresses(true),
      ];
    });
    assert.deepEqual(addresses, [
      { box: "falcon", port: 2 }, { box: "r1", port: 1 }, null,
      [{port:17,remote:1},{port:18,remote:1},{port:19,remote:1},{port:20,remote:1},{port:17,remote:2}],
      [{port:17,remote:1},{port:17,remote:2},{port:18,remote:1},{port:18,remote:2},{port:19,remote:1}],
    ]);
    await page.click("#tabSchema");
    const part = page.locator(".sside .chip").first();
    const firstPort = page.locator('[data-act="ssassign"][data-box="falcon"][data-port="1"]');
    const segmentId = await part.getAttribute("data-seg");
    await part.dragTo(firstPort);
    await page.waitForFunction(id => plan().segs.some(segment => segment.id === id && segment.box === "falcon" && segment.port === 1), segmentId);
    await page.click("#tabSite");
    assert.match(await page.locator("#tabSite").innerText(), /Site Plan/);

    const board = page.locator("#siteBoard");
    const controller = page.locator('.site-item[data-site-item="box:falcon"]');
    await controller.dragTo(board, { targetPosition: { x: 180, y: 140 } });
    const prop = page.locator('.site-item[data-site-item="prop:Example - Left arch 1"]');
    await prop.click();
    await board.click({ position: { x: 500, y: 170 } });
    await page.fill("#siteZoneName", "Front yard");
    await page.click('[data-site-action="zone-add"]');
    await page.selectOption("#siteZone", "Front yard");
    await page.fill("#siteWidth", "25");
    await page.press("#siteWidth", "Tab");
    await page.selectOption("#siteBox", "falcon");
    const port = page.locator('[data-site-action="assign"][data-port="4"]');
    await prop.dragTo(port);
    await page.waitForFunction(() => plan().segs.some(segment =>
      segment.prop === "Example - Left arch 1" && segment.box === "falcon" && segment.port === 4));
    await page.locator('[data-site-action="route"]').click();
    await board.click({ position: { x: 340, y: 260 } });
    await page.fill("#siteRouteLength", "8.5");
    await page.press("#siteRouteLength", "Tab");
    await page.click('[data-site-action="route-done"]');
    assert.equal((await board.locator("polyline").getAttribute("points")).split(" ").length, 3);
    assert.match(await page.locator('[data-site-action="route"]').innerText(), /8\.5 m/);

    await page.locator("#sitePhoto").setInputFiles(path.join(root, "build/icon.png"));
    await page.waitForFunction(() => document.querySelector("#siteBoard img")?.complete);
    await page.click("#tabPlan");
    assert.match(await page.locator('.port[data-box="falcon"][data-port="4"]').innerText(), /Left arch 1/);
    const gamma = page.locator('[data-port-gamma="falcon:4"]');
    const current = () => page.evaluate(() => {
      const p = plan(), segment = p.segs.find(s => s.box === "falcon" && s.port === 4);
      return segAmp(p, segment);
    });
    const linear = await current();
    assert.ok(linear > 0);
    await gamma.selectOption("2.3");
    assert.ok(Math.abs(await current() / linear - 0.30 ** 1.3) < 1e-9);
    const exported = await page.evaluate(async () => {
      const files = new Map(), originalOffer = offer;
      offer = (name, bytes) => files.set(name.split(".").pop(), bytes);
      try {
        document.getElementById("btnXlsx").onclick();
        await document.getElementById("btnPdf").onclick();
        const book = XLSX.read(files.get("xlsx"), { type: "array" });
        const overview = XLSX.utils.sheet_to_json(book.Sheets.Overview, { header: 1 });
        const headers = overview.find(row => row.includes("Gamma"));
        const row = overview.find(row => row[1] === "4" && row[2] === 100);
        const pdf = new TextDecoder().decode(files.get("pdf"));
        return { gamma: row?.[headers.indexOf("Gamma")], amps: row?.[headers.indexOf("Amps")], pdfHasGamma: pdf.includes("G 2.3") };
      } finally {
        offer = originalOffer;
      }
    });
    assert.equal(exported.gamma, 2.3);
    assert.equal(exported.amps, Math.round((await current()) * 100) / 100);
    assert.equal(exported.pdfHasGamma, true);
    await page.waitForFunction(() => dirty.size === 0 && !flush.busy);
    assert.deepEqual(session.errors, []);
    await session.app.close();
    session = await start();
    await session.page.click("#tabPlan");
    assert.equal(await session.page.locator('[data-port-gamma="falcon:4"]').inputValue(), "2.3");
    await session.page.click("#tabSite");
    assert.equal(await session.page.locator(".site-pin").count(), 2);
    assert.equal(await session.page.locator("#siteBoard img").count(), 1);
    assert.equal(await session.page.locator("#siteWidth").inputValue(), "25");
    await session.page.locator('.site-pin[data-kind="prop"]').click();
    assert.equal(await session.page.locator("#siteZone").inputValue(), "Front yard");
    assert.equal((await session.page.locator("#siteBoard polyline").getAttribute("points")).split(" ").length, 3);
    assert.match(await session.page.locator('[data-site-action="route"]').innerText(), /8\.5 m/);
    const preview = session.page;
    const enclosure = preview.locator('.site-pin[data-site-item="box:falcon"]');
    await enclosure.click();
    const details = preview.locator(".site-box-details");
    assert.equal(await enclosure.getAttribute("aria-expanded"), "true");
    assert.equal(await details.locator("[data-site-external]").count(), 2);
    assert.equal(await preview.locator('.site-item[data-site-item="power:p1"]').count(), 0);
    await preview.fill("#siteEnclosureName", "Front enclosure");
    await preview.press("#siteEnclosureName", "Tab");
    assert.match(await enclosure.innerText(), /Front enclosure/);
    await details.locator('[data-site-external="p1"]').check();
    const external = preview.locator('.site-item[data-site-item="power:p1"]');
    await external.click();
    await preview.locator("#siteBoard").click({ position: { x: 300, y: 70 } });
    await preview.locator('.site-pin[data-kind="prop"]').click();
    await preview.selectOption("#siteInjection", "p1");
    await preview.click('[data-site-action="injection-add"]');
    assert.equal(await preview.locator('#siteBoard polyline[stroke-dasharray]').count(), 2);
    assert.equal(await preview.evaluate(() => plan().segs.find(segment => segment.prop === "Example - Left arch 1").port), 4);
    await enclosure.click();
    await details.locator('[data-site-external="p1"]').uncheck();
    assert.equal(await preview.locator('.site-pin[data-kind="power"]').count(), 0);
    assert.equal(await preview.locator('#siteBoard polyline[stroke-dasharray]').count(), 1);
    await preview.click('[data-site-action="box-close"]');
    assert.equal(await enclosure.getAttribute("aria-expanded"), "false");
    await session.page.selectOption("#ppLanguage", "nl");
    await session.page.click("#btnLimits");
    await session.page.selectOption("#ppTheme", "light");
    assert.match(await session.page.locator("#tabSite").innerText(), /Plattegrond/);
    assert.equal(await session.page.locator("html").getAttribute("data-theme"), "light");
    assert.deepEqual(session.errors, []);
    console.log("Site Plan: placement, drag-to-port, cable route, photo, locations and restart passed.");
  } finally {
    await session.app.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
