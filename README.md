# Unicron Orbit

[프로젝트 위키](wiki/README.md)

[Open the player](https://unicron-orbit-v52.saidthepig.chatgpt.site)

An interactive, fan-made transformation from planet to robot. Pause the action to inspect the mechanisms from any angle.

## Run locally

With Node.js and npm installed, run the following from the repository root.

~~~sh
npm ci
npm run build
~~~

Open `dist/index.html` in a WebGL-capable browser. After building, playback works offline. To host the player, serve the contents of the dist directory as static files.

## Controls

- Select Play to start the animation with synchronized audio. Drag the timeline to seek.
- Drag the scene to orbit, scroll to zoom and double-click to reset the view.
- Select 4 Views to inspect the same frame from four angles. Drag inside a pane to change its camera.
- Adjust the volume or select Mute.

## Contents

The src directory contains the model, materials, motion, camera, renderer and controls. The assets directory contains the loading image, icon and a single synchronized music and effects mix. The build bundles the pinned Three.js dependency and the audio locally. Rendered videos, older versions and development captures are excluded.

This is a noncommercial fan project. Rights to third-party material remain with their respective owners.

## Motion checks

The build checks 13 key frames. Run `npm test` for the full timeline or `npm run inspect -- 331 331 "Greave housing" "Split toe"` for a pair of assemblies. See the [runbook](wiki/runbook.md) for coverage and limitations.
