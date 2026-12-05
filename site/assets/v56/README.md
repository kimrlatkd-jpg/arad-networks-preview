# V56 subtle flow refinement from V54

Native procedural light-ribbon rendering created for ARAD Networks.
This version preserves V54's camera render(t), 221 light paths, colors,
bloom settings, exact vector font geometry, and final composition.
It does not use the rejected V55 884-fibre arrangement or its camera.

Only the per-glyph phase timing changes. Glyph i arrives at
1.15 + i × 0.3316666667 seconds and completes its trace 0.47 seconds later.
The shared incoming field remains continuous. A tail seats from arrival
+ 0.02 s through finish + 0.16 s; each glyph cleans up from finish + 0.02 s
through finish + 0.24 s. Adjacent traces overlap while the approved camera
continues its motion. The existing 2.5-second business-frame exit is unchanged.

Delivery: 6.5 seconds, 390 frames, 60 fps, H.264/yuv420p, silent, fast-start.
Landscape master: native 3840×2160; 1920×1080 HD delivery.
Portrait master: native 2160×3840; 1080×1920 HD delivery.
HD files are Lanczos downsampled from the native 4K masters.
Playback retains V54's constant 1× rate, measured startup buffer and
native-contour initialization without a second font download.

The accepted V54 runtime and media remain preserved. V55 is rejected and
retained unused. This revision uses no new Higgsfield generation or credits.
