# V54 angular light typography

Native procedural light-ribbon rendering, created for ARAD Networks.
The same font geometry defines the forming paths and the final title.
The incoming field follows a coordinated overlapping left-to-right wave;
quintic easing is baked into every frame. There is no rounded intermediate
font, optical-flow frame interpolation, or separate DOM title replacement.

Delivery: 6.5 seconds, 390 frames, 60 fps, H.264/yuv420p, silent, fast-start.
Landscape master: native 3840×2160; antialiased 1920×1080 delivery.
Portrait master: native 2160×3840; antialiased 1080×1920 delivery.
HD files are downsampled from the 4K masters with a Lanczos filter.

Playback uses a constant 1× rate, buffered startup, and size-appropriate media.
Final-frame contours are measured from the rendered video for the existing
2.5-second title-to-business-frame transition.

The V53 media and runtime remain preserved. This revision uses no new
Higgsfield generation or credits.
