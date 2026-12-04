import { useEffect, useState } from 'react';
import { authRedirect, googleAvailable, supabase } from './supabase';

type Translate = (tr: string, en: string) => string;

export function Account({ email, signedIn, t }: { email?: string; signedIn: boolean; t: Translate }) {
  const [mode, setMode] = useState<'login' | 'register' | 'account'>();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [provider, setProvider] = useState<'checking' | 'enabled' | 'disabled' | 'unavailable'>('checking');
  const checkingProvider = !!mode && !signedIn;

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
          provider:'google', options:{ redirectTo:authRedirect, skipBrowserRedirect:true },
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
    <button className="account-button" onClick={() => { setMode(signedIn ? 'account' : 'login'); setFailed(false); if (!mode) setProvider('checking'); }}>
      {signedIn ? t('Hesap', 'Account') : t('Giriş', 'Sign in')}
    </button>
    {mode && <section className="account-dialog" aria-labelledby="account-title">
      <div className="account-dialog-content">
        <h2 id="account-title">{mode === 'account' ? t('Hesabım', 'My account') : mode === 'login' ? t('Giriş yap', 'Sign in') : t('Kayıt ol', 'Create an account')}</h2>
        {signedIn ? <>
          {email && <p>{email}</p>}
          <button className="primary" disabled={pending} onClick={() => void submit()}>{t('Çıkış yap', 'Sign out')}</button>
        </> : <>
          <p>{mode === 'register'
            ? t('Google hesabınla kayıt ol ve ilerlemeni cihazların arasında taşı.', 'Create an account with Google to keep your progress across devices.')
            : t('Kaldığın yerden devam etmek için Google hesabınla giriş yap.', 'Sign in with Google to pick up where you left off.')}</p>
          {provider === 'enabled'
            ? <button className="primary" disabled={pending} onClick={() => void submit()}>{mode === 'register' ? t('Google ile kayıt ol', 'Sign up with Google') : t('Google ile giriş yap', 'Sign in with Google')}</button>
            : <p role="status">{provider === 'checking' ? t('Google girişi kontrol ediliyor…', 'Checking Google sign-in…')
              : provider === 'unavailable' ? t('Google girişine ulaşılamıyor. Misafir olarak devam edebilirsin.', 'Google sign-in is unavailable. You can continue as a guest.')
              : t('Google girişi henüz etkin değil. Misafir olarak devam edebilirsin.', 'Google sign-in is not enabled yet. You can continue as a guest.')}</p>}
          <button className="quiet" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? t('Kayıt ol', 'Create an account') : t('Giriş yap', 'Sign in')}
          </button>
        </>}
        {failed && <p role="alert">{t('İşlem tamamlanamadı. Bağlantını kontrol edip tekrar dene.', 'Could not complete the request. Check your connection and try again.')}</p>}
        <button className="quiet" onClick={() => setMode(undefined)}>{t('Kapat', 'Close')}</button>
      </div>
    </section>}
  </>;
}
