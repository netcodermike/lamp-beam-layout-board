import assert from 'node:assert/strict';
import test from 'node:test';
import { footprint, scanCoverage } from './app.mjs';

const lamp = { x: 3, y: 1.8, height: 2, angle: 60, tilt: 0, bearing: 0 };
const close = (actual, expected, tolerance = 1e-9) => assert.ok(Math.abs(actual - expected) < tolerance, actual + ' ≠ ' + expected);

test('vertical cone gives a circle with radius h tan(a/2)', () => {
  const shape = footprint(lamp);
  close(shape.major, 2 * Math.tan(Math.PI / 6));
  close(shape.minor, shape.major);
  close(shape.x, lamp.x);
});

test('tilt extends the major axis and shifts the bearing', () => {
  const angled = { ...lamp, tilt: 20, bearing: 90 };
  const shape = footprint(angled);
  assert.ok(shape.major > shape.minor);
  close(shape.x, lamp.x);
  assert.ok(shape.y > lamp.y);
  assert.equal(footprint({ ...lamp, tilt: 60 }), null);
});

test('grid approximates analytic circle area and counts overlap correctly', () => {
  const solo = scanCoverage([lamp], 200, 120);
  close(solo.covered * 21.6, Math.PI * footprint(lamp).major ** 2, .05);
  close(solo.overlap, 0);
  const shared = scanCoverage([lamp, lamp], 200, 120);
  close(shared.covered, solo.covered);
  close(shared.overlap, solo.covered);
  assert.throws(() => footprint({ ...lamp, angle: 0 }), RangeError);
});

test('normalizes large bearings and rejects sparse lamp arrays', () => {
  const properties = { ...lamp, x: 2, y: 1, tilt: 20 };
  assert.deepEqual(footprint({ ...properties, bearing: Number.MAX_VALUE }),
    footprint({ ...properties, bearing: Number.MAX_VALUE % 360 }));
  assert.throws(() => scanCoverage(Array(1)), RangeError);
});
