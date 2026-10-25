import { imageReference, type ImageReference } from '@/lib/api/media';

export const authMedia: Record<'login' | 'register' | 'forgot' | 'otp', ImageReference> = {
  login: imageReference('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85', 'A fashion portrait for Krist login'),
  register: imageReference('https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85', 'A lifestyle portrait for Krist registration'),
  forgot: imageReference('https://images.unsplash.com/photo-1496744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=85', 'A bright fashion image for password recovery'),
  otp: imageReference('https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85', 'A fashion image for mobile verification'),
};
