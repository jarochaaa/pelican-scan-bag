import { useI18n } from '../i18n';
import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/ui';

/** A2 · Dispatching OFF: checkout ends here, no scanning part. Placeholder data only. */
export function CompleteScreen({ onBack }: { onBack: () => void }) {
  const { t } = useI18n();
  return (
    <div className="screen screen-enter">
      <div className="screen__scroll">
        <PageHeader title="fp-6816" onLeading={onBack} onInfo={() => {}} timer={{ label: t('lateMin', { n: 171 }), tone: 'danger' }} />
        <div className="done">
          <div className="done__hero">
            <h2 className="done__title">{t('youAreDone')}</h2>
            <span className="done__count">58</span>
            <p className="done__sub">
              {t('orderDone')}
              <br />
              <b>{t('riderSoon')}</b>
            </p>
          </div>

          <section className="done__rider" aria-label={t('rider')}>
            <h3>{t('rider')}</h3>
            <div className="done__rider-row">
              <div>
                <b>Pelican rider</b>
                <div className="done__muted">Primary</div>
              </div>
              <span className="done__muted">{t('lateMin', { n: 171 })}</span>
            </div>
          </section>

          <section className="done__pay" aria-label={t('payment')}>
            <h3>{t('payment')}</h3>
            <div className="done__pay-row"><b>{t('paidAtCheckout')}</b><b>PKR 127.52</b></div>
            <div className="done__pay-row done__pay-row--muted"><span>{t('details')}</span><b>{t('balance')}</b></div>
            <div className="done__pay-row done__pay-row--muted"><span>{t('wallet')}</span><b>PKR 0.00</b></div>
            <div className="done__pay-row done__pay-row--muted"><span>{t('fees')}</span><b>PKR 7.52</b></div>
          </section>
        </div>
      </div>
      <div className="screen__cta">
        <Button disabled>{t('startOrderDispatching')}</Button>
      </div>
    </div>
  );
}
