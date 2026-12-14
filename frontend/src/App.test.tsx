import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { App } from './App';

test('отображает название приложения на стартовой странице', () => {
  expect(renderToStaticMarkup(<App />)).toContain('<h1>EventTracker</h1>');
});
