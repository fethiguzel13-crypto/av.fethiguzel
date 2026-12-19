import { permanentRedirect } from 'next/navigation';

/**
 * TBB Reklam Yasağı Yönetmeliği m.7/1-e uyumu: eski `/ercis-avukat` adresi
 * kalıcı olarak tarafsız `/buro` büro bilgisi sayfasına yönlenir.
 */
export default function ErcisAvukatRedirect() {
  permanentRedirect('/buro');
}
