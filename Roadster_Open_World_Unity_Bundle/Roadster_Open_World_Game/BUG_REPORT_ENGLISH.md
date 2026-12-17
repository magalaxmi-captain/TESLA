# Imported humans and pedestrian collision — 6 November 2026

## Changes
Actual user-supplied Nathan and Sophia models replace nearby pedestrian stand-ins on WebGL. FBX-to-GLB conversion preserved skinning and animation. Nathan: 21,506 triangles; Sophia: 16,475 triangles. Textures reduced to a maximum 2048 px. Nathan's initial bind-pose frames were trimmed and forward root motion removed to prevent double movement. Sophia's Z-up orientation is corrected, and both models use centimetre-to-metre scaling. Eight independent skeleton clones of each model share geometry/textures. Detailed actors render within 65 m; distant actors use simple stand-ins.

Player/pedestrian collision uses a swept three-circle vehicle approximation against a pedestrian box to catch fast crossings. On hit, speed drops, a small vehicle integrity penalty is applied, pedestrian locomotion/animation pauses, and a scripted sideways fall/recovery runs for four seconds. Cooldown prevents repeated hit counting. Airborne clearance and stationary-player checks avoid false impacts. Repair/recover clears reaction state.

## Validation
Two regression rounds: 46/46 passed each, including six new pedestrian tests. tests/asset-validation.json records independent checks for both GLBs: loader parsing, independent cloned bones, finite skinned vertex transforms, upright 1.5–2.1 m scale, root-drift limits, pose changes and texture presence. Both passed. Offline diagnostic renders of posed textured geometry were inspected to check orientation and UV alignment.

Cloud browser initialized and started Free roam, with the explicit compatibility-mode character message. City life controls remained usable. This browser does not provide WebGL, so the detailed character loading/rendering branch and final GPU material/shadow quality were NOT visually verified in-game. Offline model validation is not a substitute for a GPU playtest. No FPS benchmark or zero-lag claim.

## Known limits
- Scripted whole-character fall/recovery, not a bone-based physics ragdoll or motion-captured hit animation. No injury visuals, body deformation or persistent damage.
- Simple collision proxies, fixed four-second recovery and approximate vehicle slowdown. AI traffic does not hit pedestrians.
- Sophia has only the supplied idle animation; she stands. Nathan uses the supplied walk. Only two character identities repeat across the city. Drivers remain simple figures.
- FBX import reduced vertices with more than four bone influences to four, as required by this runtime. Minor skin deformation differences are possible.
- CPU fallback cannot render the detailed skinned/textured characters, so it retains simple people and labels that limitation. Loading failures likewise preserve stand-ins and show a message.
- Detailed actors add GPU cost. Far actors switch to stand-ins at 65 m; transitions can be visible. No claim of GTA-level graphics.
- External assets require HTTP serving locally; use the included Python launchers instead of double-clicking index.html. No third-party network requests are needed while playing.
- Prior limitations remain: illustrative Tesla CAD/thrust values, simple traffic navigation, screen-space rain and wet-road appearance without changed grip.

## Landscape mobile update — 2026-11-06
Added auto-detected touch/keyboard layouts with a saved manual override. Mobile has steering, pedals, lift, yaw, roll, cut lift, home, camera, parts, pause and fullscreen buttons. Settings and missions are accessed through Menu.

Fixed: single shared pointer release could cancel another held control; touch release now tracks each pointer independently. Camera drag ignores other pointer IDs. Inputs reset on pause, resize, visibility/focus loss and control-mode changes.

Validation: 54/54 automated checks passed in each of two rounds. Eight new checks cover simultaneous steering/acceleration, independent release, opposite pedals, cancellation, lost capture, two fingers on the same button, reset and mode selection. Browser checked at 844×390 and 667×375 iframe layouts; GO produced motion, Menu opened settings and PC override restored keyboard layout.

Limits: these are responsive browser checks, not physical Android/iOS tests. Multi-touch event handling was unit tested; actual simultaneous finger input, GPU graphics and sustained phone FPS remain unverified. Cloud browser used CPU compatibility rendering. Fullscreen and orientation locking vary by browser; rotate manually when unavailable.
