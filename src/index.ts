import { getBlocklistPatternRegExp } from './lib';
import { getPageTitle, getPageURL } from './page';
import { rosePine } from './themes';
import { whatsAppUntrap, youTubeUnTrap } from './untrap';

api.Hints.style(rosePine.hintsCSS);
api.Hints.style(rosePine.hintsCSS, 'text');

settings.theme = rosePine.theme;
settings.tabsThreshold = 0; // Always search tabs using Omnibar

// Ignore this domains
settings.blocklistPattern = getBlocklistPatternRegExp([
  'https://app.todoist.com',
  'https://calendar.google.com',
  'https://docs.google.com',
  'https://excalidraw.com',
  'https://gemini.google.com',
  'https://keep.google.com',
  'https://linear.app',
  'https://mail.google.com',
  'https://nikolam-dev.atlassian.net',
  'https://tasks.google.com',
  'https://ticktick.com',
  'https://track.toggl.com/timer',
  'https://trello.com',
]);

api.unmap('<Ctrl-6>'); // Preserve switch to sixth workspace
api.unmap('<Ctrl-h>'); // Preserve history keymap
api.unmap('<Ctrl-j>'); // Preserve downloads keymap

// I don't want to use multipliers
api.unmap('0');
api.unmap('1');
api.unmap('2');
api.unmap('3');
api.unmap('4');
api.unmap('5');
api.unmap('6');
api.unmap('7');
api.unmap('8');
api.unmap('9');

api.unmap('t');

// Add support for seek video percentage anywhere
for (let i = 0; i <= 9; i++) {
  const percent = i * 10;
  api.mapkey(String(i), `Seek to ${percent}% of video`, () => {
    const video = document.querySelector('video');
    if (!video || !video.duration || isNaN(video.duration)) return;
    video.currentTime = (video.duration * percent) / 100;
  });
}

api.mapkey('<Backspace>yl', '[Y]ank [L]ink', () => {
  const title = getPageTitle();
  const href = getPageURL();
  const link = `[${title}](${href})`;

  api.Clipboard.write(link);
});

api.mapkey('<Ctrl-a>', 'Increase speed', () => {
  const video = document.querySelector('video');

  if (!video) return;

  video.playbackRate = video.playbackRate + 0.1;

  api.Front.showBanner(`${video.playbackRate.toFixed(1)}x`);
});

api.mapkey('<Ctrl-x>', 'Decrement speed', () => {
  const video = document.querySelector('video');

  if (!video) return;

  video.playbackRate = video.playbackRate - 0.1;

  api.Front.showBanner(`${video.playbackRate.toFixed(1)}x`);
});

function seekBy(video: HTMLVideoElement, seconds: number): void {
  if (!video.duration || isNaN(video.duration)) return;
  const target = Math.min(
    Math.max(0, video.currentTime + seconds),
    video.duration,
  );

  video.currentTime = target;
}

api.mapkey('<Alt-a>', 'Fast forward 5 seconds', () => {
  const video = document.querySelector('video');
  if (!video) return;

  seekBy(video, 5);
});

api.mapkey('<Alt-x>', 'Rewind 5 seconds', () => {
  const video = document.querySelector('video');
  if (!video) return;

  seekBy(video, -5);
});

api.mapkey('<Backspace>rs', '[R]eset [S]peed', () => {
  const video = document.querySelector('video');

  if (!video) return;

  video.playbackRate = 1;

  api.Front.showBanner(`${video.playbackRate.toFixed(1)}x`);
});

api.mapkey('<Backspace>ps', '[P]referred [S]peed', () => {
  const video = document.querySelector('video');

  if (!video) return;

  video.playbackRate = 1.4;

  api.Front.showBanner(`${video.playbackRate.toFixed(1)}x`);
});

// Untrap
whatsAppUntrap();
youTubeUnTrap();
