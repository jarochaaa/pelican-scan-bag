import { useState } from 'react';
import { useI18n } from '../i18n';
import { assets, InfoCircle } from '../components/icons';

/** A2 · Dispatching OFF: checkout ends here, no scanning part. Placeholder data only. */
export function CompleteScreen({ onBack, onRestart }: { onBack: () => void; onRestart: () => void }) {
  const { t } = useI18n();
  const [ended, setEnded] = useState(false);

  if (ended) {
    return (
      <div className="screen screen-enter">
        <div className="screen__scroll done-end">
          <img src={assets.trophy} width={72} height={72} alt="" />
          <h2 className="done__title">{t('flowEnded')}</h2>
          <p className="done__sub">{t('orderDone')}</p>
        </div>
        <div className="screen__cta">
          <button type="button" className="btn" onClick={onRestart}>{t('restartFlow')}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="screen screen-enter">
      <div className="screen__scroll">
        <header className="done-head">
          <button type="button" className="icon-btn" aria-label={t('back')} onClick={onBack}>
            <img className="mirror" src={assets.arrowBackward} width={24} height={24} alt="" />
          </button>
          <h1 className="done-head__title">
            fp-6816
            <InfoCircle width={18} height={18} aria-hidden />
          </h1>
          <span className="done-head__late">{t('lateMin', { n: 171 })}</span>
        </header>

        <div className="done">
          <section className="done__hero">
            <h2 className="done__title">{t('youAreDone')}</h2>
            <span className="done__count">58</span>
            <p className="done__sub">
              {t('orderDone')}
              <br />
              <b>{t('riderSoon')}</b>
            </p>
            <div className="done__id">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
                <path d="M12 3 3 8l9 5 9-5-9-5Z" fill="currentColor" />
                <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
              </svg>
              FP-6816
            </div>
            <span className="done__chip">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <rect x="4" y="3" width="16" height="7" rx="2" />
                <path d="M4 14h16v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5Z" />
              </svg>
              {t('products3', { n: 3 })}
            </span>
          </section>

          <section className="done__rider" aria-label={t('rider')}>
            <h3>{t('rider')}</h3>
            <div className="done__rider-row">
              <div>
                <b>Pelican rider</b>
                <div className="done__muted">Primary</div>
              </div>
              <span className="done__pill">
                <img src={assets.courier} width={14} height={14} alt="" />
                {t('lateMin', { n: 171 })}
              </span>
            </div>
          </section>

          <section className="done__pay" aria-label={t('payment')}>
            <h4>{t('payment')}</h4>
            <div className="done__pay-row"><b>{t('paidAtCheckout')}</b><b>PKR 127.52</b></div>
            <div className="done__pay-row done__pay-row--muted"><span>{t('details')}</span><b>{t('balance')}</b></div>
            <div className="done__pay-row done__pay-row--muted"><span>{t('wallet')}</span><b>PKR 0.00</b></div>
            <div className="done__pay-row done__pay-row--muted"><span>{t('fees')}</span><b>PKR 7.52</b></div>
          </section>
        </div>
      </div>
      <div className="screen__cta">
        <button type="button" className="btn btn--dispatch" onClick={() => setEnded(true)}>{t('startOrderDispatching')}</button>
      </div>
    </div>
  );
}
