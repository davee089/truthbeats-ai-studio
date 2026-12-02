# Truthbeats AI Studio — architecture

Goal: free, local-first music video creation from audio, lyrics and images. No mandatory subscription or credits.

## Pipeline
1. Import local MP3/WAV; optional authorized URL adapter.
2. Analyze audio energy, beats and sections; optional transcription and lyric alignment.
3. Generate editable storyboard with scene timing, emotion, character references and image prompts.
4. Import images or use optional image-generation adapters.
5. Estimate depth and segmentation with optional local models; animate masked regions and layered camera movement.
6. Select transitions using scene continuity and audio timing.
7. Preview and export with original audio. Target: 1080p, 30 fps.

## Development milestones
- M1: browser audio/image import, editable timeline, preview and export.
- M2: local depth estimation and masked procedural animation.
- M3: optional language-model storyboard and lyric alignment.
- M4: Android performance tests and public deployment.

## Constraints
No external service is required for the basic editor. Optional model downloads and hosted inference may require internet, hardware or fees. Procedural animation is not generative video. Model licenses must be reviewed independently. Never commit credentials or personal media.

Status: initial design, not a finished application.
