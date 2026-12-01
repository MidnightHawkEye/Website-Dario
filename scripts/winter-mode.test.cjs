const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");

const source = readFileSync(join(__dirname, "../js/era-init.js"), "utf8");

function startCalendar(clock) {
    let now = clock;
    let timerId = 0;
    const timers = new Map();
    const events = [];
    const classes = new Set();
    const document = Object.assign(new EventTarget(), {
        hidden: false,
        documentElement: {
            dataset: {},
            classList: {
                contains: (name) => classes.has(name),
                toggle: (name, enabled) => enabled
                    ? classes.add(name)
                    : classes.delete(name)
            }
        }
    });
    const window = Object.assign(new EventTarget(), {
        matchMedia: () => Object.assign(new EventTarget(), { matches: false }),
        setTimeout(callback, delay) {
            timers.set(++timerId, { callback, delay });
            return timerId;
        },
        clearTimeout: (id) => timers.delete(id)
    });
    class SimulatedDate extends Date {
        constructor(...args) {
            super(...(args.length ? args : [now]));
        }
    }
    for (const name of ["dario:snow-mode-change", "dario:winter-mode-change"]) {
        window.addEventListener(name, (event) => events.push(event.type));
    }
    runInNewContext(source, {
        window,
        document,
        localStorage: { getItem: () => null },
        Date: SimulatedDate,
        CustomEvent
    });
    return { window, document, classes, timers, events, setDate: (date) => { now = date; } };
}

test("winter follows the visitor's local December calendar", () => {
    for (const [year, month, day, phase] of [
        [2026, 10, 30, "off"],
        [2026, 11, 1, "early"],
        [2026, 11, 15, "early"],
        [2026, 11, 24, "peak"],
        [2026, 11, 26, "peak"],
        [2026, 11, 27, "late"],
        [2026, 11, 31, "late"],
        [2027, 0, 1, "off"]
    ]) {
        const { window, classes, timers } = startCalendar(new Date(year, month, day, 12));
        assert.equal(window.darioWinterMode.getPhase(), phase);
        assert.equal(window.darioWinterMode.isActive(), phase !== "off");
        assert.equal(classes.has("snow-mode"), phase !== "off");
        assert.equal(timers.size, 1);
    }
});

test("midnight and returning to the page refresh winter with one timer", () => {
    const calendar = startCalendar(new Date(2026, 10, 30, 23, 59, 55));
    const { window, document, timers, events, setDate } = calendar;
    const [[midnightId, midnight]] = timers;
    assert.equal(midnight.delay, 5050);
    setDate(new Date(2026, 11, 1));
    timers.delete(midnightId);
    midnight.callback();
    assert.equal(window.darioWinterMode.getPhase(), "early");
    assert.equal(timers.size, 1);

    setDate(new Date(2026, 11, 24));
    document.hidden = true;
    document.dispatchEvent(new Event("visibilitychange"));
    assert.equal(window.darioWinterMode.getPhase(), "early");
    document.hidden = false;
    document.dispatchEvent(new Event("visibilitychange"));
    assert.equal(window.darioWinterMode.getPhase(), "peak");

    setDate(new Date(2027, 0, 1));
    window.dispatchEvent(new Event("pageshow"));
    window.dispatchEvent(new Event("pageshow"));
    assert.equal(window.darioWinterMode.getPhase(), "off");
    assert.equal(timers.size, 1);
    assert.deepEqual(events, [
        "dario:snow-mode-change",
        "dario:winter-mode-change",
        "dario:winter-mode-change",
        "dario:snow-mode-change",
        "dario:winter-mode-change"
    ]);
});
