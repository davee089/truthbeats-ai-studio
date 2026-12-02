# Spatial Intelligence & AI Director

## Spatial pipeline
Estimate depth using a local browser-compatible model (candidate: Depth Anything V2 Small). Segment foreground objects, reconstruct occluded background, and composite layers with independent motion. Depth warping alone is not object cutout or inpainting. Provide horizontal, vertical, orbit and optional permission-based device orientation preview; export uses deterministic camera paths. Expose strength, speed and direction per scene. Test edge artifacts, portrait images and Android memory usage.

## Director workflow
Import audio and lyrics. Align lyrics with audio timestamps (manual/SRT first, optional transcription later). Generate editable scene records with start/end, lyric excerpt, emotion, visual description, character continuity, image prompt, negative prompt, camera direction, transition and asset assignment. Support copying individual prompts or all prompts for external image generation, then importing matching images. Optional generation adapters must disclose costs and model licenses. No mandatory external service.

## Acceptance criteria
Foreground and background visibly move at different rates; no exposed transparent holes; direction is selectable; storyboard can be edited before image generation; imported assets map to scene IDs; timing remains editable. These are planned capabilities, not implemented or tested by this document.
