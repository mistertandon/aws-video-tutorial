#!/usr/bin/env node

/**
 * Post-install script to patch videojs-markers plugin
 * Changes innerText to innerHTML to enable HTML rendering in tooltips
 */

const fs = require('fs');
const path = require('path');

const filesToPatch = [
  'node_modules/videojs-markers/src/videojs.markers.js',
  'node_modules/videojs-markers/dist/videojs-markers.js',
  'node_modules/videojs-markers/dist/videojs-markers.min.js',
];

const patches = [
  {
    // For src and dist (non-minified) files
    search: ".innerText = setting.markerTip.text(marker)",
    replace: ".innerHTML = setting.markerTip.text(marker)",
  },
  {
    // For minified file
    search: ".innerText=j.markerTip.text(r)",
    replace: ".innerHTML=j.markerTip.text(r)",
  },
];

console.log('Patching videojs-markers for HTML tooltip support...');

filesToPatch.forEach((filePath) => {
  const fullPath = path.join(process.cwd(), filePath);

  if (!fs.existsSync(fullPath)) {
    console.log(`  Skipping ${filePath} (file not found)`);
    return;
  }

  let content = fs.readFileSync(fullPath, 'utf8');
  let patched = false;

  patches.forEach((patch) => {
    if (content.includes(patch.search)) {
      content = content.replace(patch.search, patch.replace);
      patched = true;
    }
  });

  if (patched) {
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log(`  ✓ Patched ${filePath}`);
  } else if (content.includes('.innerHTML')) {
    console.log(`  ✓ Already patched ${filePath}`);
  } else {
    console.log(`  ⚠ Could not find pattern to patch in ${filePath}`);
  }
});

console.log('Done!');
