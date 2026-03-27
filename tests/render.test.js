import test from 'node:test';
import assert from 'node:assert/strict';
import { renderMessageCard, renderShareSummary } from '../src/render.js';

test('renderMessageCard outputs author, message, and flower label', () => {
  const html = renderMessageCard({
    author: '匿名访客',
    message: '愿你一路走好',
    flowerLabel: '白菊',
    timestampLabel: '刚刚',
  });

  assert.match(html, /匿名访客/);
  assert.match(html, /愿你一路走好/);
  assert.match(html, /白菊/);
});

test('renderShareSummary falls back when no pledges are selected', () => {
  const html = renderShareSummary({
    variant: 'health',
    pledges: [],
    message: '',
  });

  assert.match(html, /从今天开始/);
});
