# Roadster — Imported Humans Edition

## Play
Open the hosted game, or extract the complete ZIP and run:
- Windows: start_windows.bat (Python 3 required).
- Linux/macOS: `bash start_linux.sh` (Python 3 required).
- Manual: `python3 start.py`, then http://127.0.0.1:8765.
Keep the terminal open. The local server listens only on your computer. No internet is needed after extraction. Keep dist/assets and dist/vendor next to index.html. Opening index.html with file:// is not supported for loading the external GLB models.

## Characters
Your supplied Nathan walking and Sophia idling FBX models were converted to GLB. Original diffuse and normal textures are included at up to 2048 px. City life has eight Nathan walkers and eight Sophia idle characters. The uploaded idle clip is preserved: Sophia does not slide along the footpath pretending to walk.
Detailed characters display within 65 metres on WebGL. Distant people use simple stand-ins. Without WebGL, the compatibility renderer uses simple people throughout and explicitly says so; collisions still work. Vehicle drivers remain the earlier simple models.

Drive into a standing pedestrian to trigger a non-graphic fall/recovery reaction and reduce vehicle speed. This is a scripted reaction, not a physical ragdoll. There is a four-second cooldown/recovery period. Repair/recover resets pedestrian reaction state as well as recovering the car. Pedestrian impacts currently apply to the player's car, not AI traffic.

Controls: arrows drive/reverse/steer; W/S lift; Q/E roll above 20 m; A/D yaw; H autopilot home; V dismantle/reassemble; C camera; P pause; R restart. Choose City and keep City life enabled. Day, Midday, Sunset, Night, rain/sunny cycles and the existing experiments remain available.

Validation: `node tests/regression.cjs dist/index.html 1` and `node tests/verify-assets.cjs`.

## PC and landscape mobile controls
Open the same hosted game on either device. Controls defaults to Auto detect. Choose PC · keyboard or Mobile · touch manually in Controls; on mobile open Menu first.

PC: arrows drive/steer, W/S lift, A/D yaw, Q/E roll, C camera, P pause.
Mobile: rotate your phone sideways. Hold GO with left/right steering; BRAKE/REVERSE brakes then reverses. Lift +/− controls flight thrust; yaw and roll buttons control rotation; Home starts the return sequence. Drag the scene to look around. Menu pauses the game and opens missions/settings. Close Menu and press Resume to continue. Full screen requests landscape lock where supported; otherwise rotate manually.

Touch inputs support simultaneous fingers and clear on cancellation, focus loss, pause and resize. A portrait reminder is included, but landscape is the intended play layout. Hardware performance depends on the phone; no native APK is included.
