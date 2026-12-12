import { phones } from './phones.js';
import { tablets } from './tablets.js';
import { laptops } from './laptops.js';
import { displays } from './displays.js';
import { wearables } from './wearables.js';
import { gadgets } from './gadgets.js';
import { browsers } from './browsers.js';
import { windows } from './windows.js';
import { prints } from './print.js';
import { media } from './media.js';

export const frames = Object.fromEntries(
  [...phones, ...tablets, ...laptops, ...displays, ...wearables, ...gadgets, ...browsers, ...windows, ...prints, ...media].map((f) => [f.id, f]),
);
