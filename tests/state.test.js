import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialState,
  offerFlower,
  pledgeHealth,
  buildShareCard,
  lightLamp,
} from '../src/state.js';

test('offering a flower updates counts and stores memorial message', () => {
  const state = createInitialState();

  const nextState = offerFlower(state, {
    flowerId: 'white-chrysanthemum',
    author: '匿名访客',
    message: '愿悲伤化作提醒',
  });

  assert.equal(nextState.counts.flowers, state.counts.flowers + 1);
  assert.equal(nextState.counts.messages, state.counts.messages + 1);
  assert.equal(nextState.messages[0].flowerId, 'white-chrysanthemum');
  assert.equal(nextState.messages[0].message, '愿悲伤化作提醒');
});

test('creating a pledge card keeps only selected pledge labels', () => {
  const state = createInitialState();
  const nextState = pledgeHealth(state, ['sleep-early', 'book-checkup']);
  const card = buildShareCard(nextState, 'health');

  assert.equal(card.variant, 'health');
  assert.deepEqual(card.pledges, ['今晚早点睡', '本周安排一次体检或检查']);
});

test('lighting a lamp increments lamp count without creating a new message', () => {
  const state = createInitialState();
  const nextState = lightLamp(state);

  assert.equal(nextState.counts.lights, state.counts.lights + 1);
  assert.equal(nextState.messages.length, state.messages.length);
});
