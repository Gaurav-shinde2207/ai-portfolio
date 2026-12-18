# CYRIX model asset

The portfolio does not currently include a rigged CYRIX model. The scene therefore renders a clearly labeled procedural stand-in built from Three.js meshes. It is a layout and interaction prototype, not the final character asset.

To replace it, add `cyrix.glb` in this folder. The app uses `GLTFLoader` to load that file when present. Export a humanoid skeleton with clips named `idle`, `think`, `coding`, `discover`, `celebrate`, `wave`, and `guide` (case-insensitive). The controller crossfades matching clips. Include a front-facing character centered at the origin, approximately 2.2 units tall, facing +Z; keep the model and textures below 5 MB where practical.

Recommended Blender export: apply transforms, use glTF binary, embed compressed textures, include the armature and animation clips, and omit the environment/background. Validate the GLB in the browser before removing the procedural fallback.

