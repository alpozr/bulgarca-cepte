import { useEffect, useState } from 'react';
import { authRedirect, googleAvailable, supabase } from './supabase';

type Translate = (tr: string, en: string) => string;

export function Account({ email, signedIn, t }: { email?: string; signedIn: boolean; t: Translate }) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [provider, setProvider] = useState<'checking' | 'enabled' | 'disabled' | 'unavailable'>('checking');
  const checkingProvider = open && !signedIn;

  useEffect(() => {
    if (!checkingProvider) return;
    const controller = new AbortController();
    void googleAvailable(controller.signal).then(enabled => {
      if (!controller.signal.aborted) setProvider(enabled ? 'enabled' : 'disabled');
    }).catch(() => {
      if (!controller.signal.aborted) setProvider('unavailable');
    });
    return () => controller.abort();
  }, [checkingProvider]);

  async function submit() {
    if (!supabase || pending) return;
    setPending(true);
    setFailed(false);
    try {
      if (signedIn) {
        const { error } = await supabase.auth.signOut({ scope:'local' });
        if (error) throw error;
      } else {
        const { data, error } = await supabase.auth.signInWithOAuth({
          provider:'google', options:{
            redirectTo:authRedirect,
            skipBrowserRedirect:true,
          },
        });
        if (error || !data.url) throw error ?? new Error('Missing redirect');
        window.location.assign(data.url);
      }
    } catch {
      setFailed(true);
      setPending(false);
    }
  }

  return <>
    <button className="account-button" aria-expanded={open} onClick={() => {
      if (!open) { setFailed(false); setProvider('checking'); }
      setOpen(!open);
    }}>
      {signedIn ? t('Hesap', 'Account') : t('Giriş', 'Sign in')}
    </button>
    {open && <section className="account-dialog" aria-labelledby="account-title">
      <div className="account-dialog-content">
        <h2 id="account-title">{signedIn ? t('Hesabım', 'My account') : t('Giriş ve kayıt', 'Sign in or create an account')}</h2>
        {signedIn ? <>
          {email && <p>{email}</p>}
          <button className="primary" disabled={pending} onClick={() => void submit()}>{t('Çıkış yap', 'Sign out')}</button>
        </> : <>
          <p>{t('Google hesabınla giriş yap. Google hesabın yoksa yeni sekmede oluşturup buraya dön.', 'Sign in with your Google Account. If you need one, create it in a new tab and return here.')}</p>
          {provider === 'enabled' ? <div className="account-actions">
            <button className="primary" disabled={pending} onClick={() => void submit()}>{t('Google ile giriş yap', 'Sign in with Google')}</button>
            <a className="account-signup" href="https://accounts.google.com/signup" target="_blank" rel="noopener noreferrer">
              {t('Google hesabı oluştur', 'Create a Google Account')}
            </a>
          </div> : <p role="status">{provider === 'checking' ? t('Google girişi kontrol ediliyor…', 'Checking Google sign-in…')
              : provider === 'unavailable' ? t('Google girişine ulaşılamıyor. Misafir olarak devam edebilirsin.', 'Google sign-in is unavailable. You can continue as a guest.')
              : t('Google girişi henüz etkin değil. Misafir olarak devam edebilirsin.', 'Google sign-in is not enabled yet. You can continue as a guest.')}</p>}
        </>}
        {failed && <p role="alert">{t('İşlem tamamlanamadı. Bağlantını kontrol edip tekrar dene.', 'Could not complete the request. Check your connection and try again.')}</p>}
        <button className="quiet" onClick={() => setOpen(false)}>{t('Kapat', 'Close')}</button>
      </div>
    </section>}
  </>;
}
