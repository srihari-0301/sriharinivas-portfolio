/**
 * 3D Digital Human Model Configuration
 *
 * Uses a rigged, anatomically proportioned Ready Player Me Masculine `.glb` model
 * with fair warm human skin tone, thick black hair, dark brown eyes, natural eyebrows,
 * and dark professional attire, paired with a matching skeletal standing-idle `.glb`.
 *
 * REPLACEABLE CUSTOM AVATAR SLOT:
 * To replace this 3D character with a custom `.glb` resembling your own personal photograph
 * (e.g., generated via Ready Player Me, Avaturn, or sculpted in Blender):
 * 1. Place your rigged `.glb` file at `public/models/sriharinivas-avatar.glb`
 *    (or update `customGlbUrl` below to point to your file/URL).
 * 2. Keep `idleAnimationUrl` pointing to a compatible humanoid idle `.glb`, or set it
 *    to `null` if your custom `.glb` already bundles its own embedded idle animation clip.
 */
export const AVATAR_CONFIG = {
  customGlbUrl: '/models/sriharinivas-avatar.glb',
  idleAnimationUrl: '/models/male-idle.glb' as string | null,
  faceReferenceImage: '/images/face-reference-placeholder.svg',
};
