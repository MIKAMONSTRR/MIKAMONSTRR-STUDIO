# MIKAMONSTRRS STUDIO 0.4.8 — Industrial Workstation Edition

Free, open-source music production app. Licensed under GPL-3.0-only.

## Run on macOS

1. Install Node.js (LTS) if it is not already installed.
2. Open Terminal in this folder.
3. Run `npm install`
4. Run `npm start`

## New in 0.4.8

Docked browser, Playlist / Channel Rack / Piano Roll / Mixer workspaces About tab (keys 1-5), faders, FX knobs, output meter.

## Features

- 16-step drum machine
- Expanded 16-pitch piano roll with per-step velocity controls
- 16-bar clip arrangement with pattern clips, audio lanes, clip selection, move, duplicate and delete
- Audio import and microphone recording
- Mixer channel levels and global low-pass, stereo pan, delay and reverb-style send
- Undo and redo for editing operations
- Project save/open as JSON
- WAV mix export
- Electron desktop shell for macOS; the interface also runs in a modern browser

## Notes

This is an early independent DAW project, not a replacement for every feature in commercial DAWs yet. Arrangement audio clips are represented in the timeline and included in WAV export. Live playback currently sequences the pattern clips; imported audio is included during WAV export. More complete live audio clip playback, clip trimming, MIDI file import/export, and a full plugin system are planned.

Keep your v0.2.0 folder as a separate backup. This release does not overwrite it.
