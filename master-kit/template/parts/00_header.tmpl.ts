// @ts-nocheck
/**
 * __TITLE__  -  full animation for the voice-over  (1920x1080 @ 30 fps)
 * ONE CODE FILE (built by master-pack/toolkit/build.py). Every scene is timed to the words of the voice-over.
 *
 * Put this file at  src/video.tsx  and add these files to  public/ :
 *   voice.mp3   the voice-over        map.png   the map image
 *
 *   npm i remotion @remotion/cli @remotion/media-utils @remotion/google-fonts react react-dom tsx
 *   npx tsx src/video.tsx --sfx --music        # makes public/sfx/*.wav and public/music.wav (no AI, made by code)
 *   npx remotion studio src/video.tsx          # preview
 *   npx remotion render src/video.tsx MasterVideo out/video.mp4
 *
 * Audio levels: voice 100 percent, sound effects 37.5 percent, background music 15 percent (MUSIC_VOL / SFX_VOL below).
 * Rules: smash animation only for massive comparisons; ordinary text uses simple fade or slide-fade.
 */
import React from 'react';
import {Audio, Composition, Img, Sequence, registerRoot, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {loadFont as loadPoppins} from '@remotion/google-fonts/Poppins';

// ============================== 1. CONFIG + VOICE TIMING ==============================
const VW = 1920, VH = 1080, FPS = 30, DURATION = __DURATION__;
const MUSIC_VOL = 0.15, SFX_VOL = 0.375, MOUTH_GAIN = 9;
// start time (seconds) of every sentence of the script
const SENT: number[] = __SENT__;
// every word: [word, start, end, sentence index]
const WORDS: [string, number, number, number][] = __WORDS__;

