# V55 depth and sequential light typography

Native procedural light-ribbon rendering created for ARAD Networks.
884 depth-layered fibres form one tracked volume of light. The current glyph
and the next glyph receive the forming strokes, with a 150 ms handover;
completed glyphs remain in place. The first glyph begins forming at 1.00 s,
and the last glyph completes at 5.57 s, leaving a 0.93 s final hold.

The paths and final vector surfaces share the same angular font geometry.
There is no rounded intermediate alphabet or separate DOM title replacement.
The camera follows the active writing region, then pulls back to the centered
complete phrase. Acceleration and deceleration are baked into the frames.

Delivery: 6.5 seconds, 390 frames, 60 fps, H.264/yuv420p, silent, fast-start.
Landscape master: native 3840×2160; 1920×1080 HD delivery.
Portrait master: native 2160×3840; 1080×1920 HD delivery.
HD files are Lanczos downsampled from the native 4K masters.

Playback uses a constant 1× rate and requires a measured initial media buffer.
Native final-frame contours avoid waiting for a second font download.
The existing 2.5-second title-to-business-frame transition is unchanged.

V54 media and runtime remain preserved. This revision uses no new
Higgsfield generation or credits.
