export const AVATAR_PROFILE_KEY = 'senati-avatar-profile-v1';

export const DEFAULT_AVATAR_PROFILE = Object.freeze({
  model: 'male', skin: '#d6a486', hair: '#362b28', hairStyle: 'short',
  eye: '#5f4433', eyeSize: 'normal', expression: 'happy', outfit: 'senati',
  shirtColor: '#1760ac', pantColor: '#263b52', shoeColor: '#17212f', heightScale: 1
});

const MODELS = new Set(['male', 'female']);
const HAIR_STYLES = new Set(['short', 'fade', 'crew', 'spiky', 'long', 'ponytail']);
const EXPRESSIONS = new Set(['neutral', 'happy', 'surprised', 'serious', 'wink']);
const EYE_SIZES = new Set(['small', 'normal', 'large']);
const OUTFITS = new Set(['senati', 'casual']);
const HEX = /^#[0-9a-f]{6}$/i;

function color(value, fallback) {
  return typeof value === 'string' && HEX.test(value) ? value.toLowerCase() : fallback;
}
function choice(value, allowed, fallback) {
  return allowed.has(value) ? value : fallback;
}

export function normalizeAvatarProfile(raw) {
  const value = raw && typeof raw === 'object' ? raw : {};
  const height = Number(value.heightScale);
  return {
    model: choice(value.model, MODELS, DEFAULT_AVATAR_PROFILE.model),
    skin: color(value.skin, DEFAULT_AVATAR_PROFILE.skin),
    hair: color(value.hair, DEFAULT_AVATAR_PROFILE.hair),
    hairStyle: choice(value.hairStyle, HAIR_STYLES, DEFAULT_AVATAR_PROFILE.hairStyle),
    eye: color(value.eye, DEFAULT_AVATAR_PROFILE.eye),
    eyeSize: choice(value.eyeSize, EYE_SIZES, DEFAULT_AVATAR_PROFILE.eyeSize),
    expression: choice(value.expression, EXPRESSIONS, DEFAULT_AVATAR_PROFILE.expression),
    outfit: choice(value.outfit, OUTFITS, DEFAULT_AVATAR_PROFILE.outfit),
    shirtColor: color(value.shirtColor, DEFAULT_AVATAR_PROFILE.shirtColor),
    pantColor: color(value.pantColor, DEFAULT_AVATAR_PROFILE.pantColor),
    shoeColor: color(value.shoeColor, DEFAULT_AVATAR_PROFILE.shoeColor),
    heightScale: Number.isFinite(height) ? Math.max(.90, Math.min(1.12, height)) : 1
  };
}

export function loadAvatarProfile() {
  try {
    if (typeof localStorage === 'undefined') return normalizeAvatarProfile();
    return normalizeAvatarProfile(JSON.parse(localStorage.getItem(AVATAR_PROFILE_KEY) || 'null'));
  } catch {
    return normalizeAvatarProfile();
  }
}

export function saveAvatarProfile(raw) {
  const profile = normalizeAvatarProfile(raw);
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(AVATAR_PROFILE_KEY, JSON.stringify(profile));
  } catch {}
  return profile;
}
