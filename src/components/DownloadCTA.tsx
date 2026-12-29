import { motion } from 'framer-motion';
import { fadeUp } from '../utils/animations';
import LiquidGlass from './LiquidGlass';
import AppStoreBadge from './AppStoreBadge';
import ComingSoonBadge from './ComingSoonBadge';

interface DownloadCTAProps {
  appName: string;
  /** Omit while the app is not out (`comingSoon`). */
  appStoreUrl?: string;
  comingSoon?: boolean;
  /** Which store it will launch on while `comingSoon`. */
  comingSoonStore?: string;
  macAppStoreUrl?: string;
  price?: string;
  accentColor?: string;
  /** Release date shown while `appStoreUrl` takes preorders. */
  preorderDate?: string;
}

export default function DownloadCTA({
  appName,
  appStoreUrl,
  comingSoon = false,
  comingSoonStore = 'Mac App Store',
  macAppStoreUrl,
  price,
  accentColor = '#FF7A3D',
  preorderDate,
}: DownloadCTAProps) {
  const preorder = !!preorderDate;
  const actionText = preorder ? 'Preorder now' : 'Download now';

  return (
    <motion.section
      className="mt-16 px-4"
      {...fadeUp}
      aria-label={preorder ? `Preorder ${appName}` : `Download ${appName}`}
    >
      <div className="mx-auto max-w-5xl">
        <LiquidGlass
          variant="card"
          accentColor={accentColor}
          className="relative overflow-hidden rounded-3xl border-t-2 px-6 py-12 sm:px-10"
          style={{ borderTopColor: accentColor }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="text-center sm:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                {comingSoon ? `${appName} is coming soon` : preorder ? `${appName} is out ${preorderDate}` : `Ready to try ${appName}?`}
              </h2>
              <p className="mt-2 text-base sm:text-lg text-muted">
                {comingSoon
                  ? `It will be on the ${comingSoonStore}.${price ? ` ${price}.` : ''}`
                  : `${actionText} ${preorder ? 'on' : 'from'} the App Store.${price ? ` ${price}.` : ''}`}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 flex-shrink-0 self-center sm:self-auto">
              {comingSoon && <ComingSoonBadge store={comingSoonStore} />}
              {appStoreUrl && <AppStoreBadge href={appStoreUrl} appName={appName} preorder={preorder} />}
              {macAppStoreUrl && <AppStoreBadge href={macAppStoreUrl} appName={appName} store="mac" />}
            </div>
          </div>
        </LiquidGlass>
      </div>
    </motion.section>
  );
}
