import type { RowIconId } from '@/data/siteContent';

export function RowIcon({ id }: { id: RowIconId }) {
  switch (id) {
    case 'file':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M14 3v5h5" />
          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2z" />
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 24 24">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 24 24">
          <path d="m12 3 2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8z" />
        </svg>
      );
    case 'printer':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M6 9V3h12v6" />
          <rect x="3" y="9" width="18" height="8" rx="2" />
          <path d="M6 17h12v4H6z" />
        </svg>
      );
    case 'scissors':
      return (
        <svg viewBox="0 0 24 24">
          <circle cx="6" cy="6" r="2.6" />
          <circle cx="6" cy="18" r="2.6" />
          <path d="M20 4 8.6 16.5M8.6 7.5 20 20" />
        </svg>
      );
    case 'gift':
      return (
        <svg viewBox="0 0 24 24">
          <rect x="3" y="8" width="18" height="4" rx="1" />
          <path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8M12 8v13" />
          <path d="M12 8S10.5 3.5 8 3.5a2.2 2.2 0 0 0 0 4.5M12 8s1.5-4.5 4-4.5a2.2 2.2 0 0 1 0 4.5" />
        </svg>
      );
    case 'quotes':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M4 18v-5a6 6 0 0 1 6-6M14 18v-5a6 6 0 0 1 6-6" />
          <path d="M4 13h5v5H4zM14 13h5v5h-5z" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M12 20.5S4 15.6 4 9.9A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.9c0 5.7-8 10.6-8 10.6z" />
        </svg>
      );
    case 'grad':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M2 9 12 4l10 5-10 5z" />
          <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg viewBox="0 0 24 24">
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
        </svg>
      );
    case 'cross':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M12 3v18M6 8h12" />
        </svg>
      );
    case 'users':
      return (
        <svg viewBox="0 0 24 24">
          <circle cx="9" cy="8" r="3.2" />
          <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
          <path d="M17 11.5a3 3 0 1 0-2-5.3M17.5 20a5.6 5.6 0 0 0-2-4.3" />
        </svg>
      );
    case 'copy':
      return (
        <svg viewBox="0 0 24 24">
          <rect x="8" y="3" width="13" height="13" rx="2" />
          <path d="M16 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'stories':
      return (
        <svg viewBox="0 0 24 24">
          <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
          <path d="M3.5 8v8M20.5 8v8" />
        </svg>
      );
    case 'chat':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z" />
        </svg>
      );
    case 'envelope':
      return (
        <svg viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case 'megaphone':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M3 10.5v3a1.5 1.5 0 0 0 1.5 1.5H7l5 4V5L7 9H4.5A1.5 1.5 0 0 0 3 10.5z" />
          <path d="M17 8.5a5 5 0 0 1 0 7" />
        </svg>
      );
    case 'send':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" />
        </svg>
      );
    case 'poster':
      return (
        <svg viewBox="0 0 24 24">
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M8 8h8M8 12h8M8 16h5" />
        </svg>
      );
    case 'sign':
      return (
        <svg viewBox="0 0 24 24">
          <rect x="3" y="9" width="18" height="10" rx="2" />
          <path d="m8 9 4-5 4 5" />
        </svg>
      );
    case 'bunting':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M2 5c7 3 13 3 20 0" />
          <path d="m5 6 2 6 2-5.3M11 7l1 6 1-6M15 6.7l2 5.3 2-6" />
        </svg>
      );
    case 'pin':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M12 21v-6" />
          <circle cx="12" cy="9" r="5" />
        </svg>
      );
    case 'frame':
      return (
        <svg viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <rect x="7" y="8" width="10" height="8" rx="1" />
        </svg>
      );
    case 'banner':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M2 8h20v8H2z" />
          <path d="M2 8 4 12 2 16M22 8l-2 4 2 4" />
        </svg>
      );
    case 'garland':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M2 6c6 4 14 4 20 0" />
          <path d="M7 8v5h3V8.6M14 8.6V13h3V8" />
        </svg>
      );
    case 'download':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M12 3v11m0 0 4-4m-4 4-4-4" />
          <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
        </svg>
      );
    case 'tag':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M20.5 13.3 13.3 20.5a2 2 0 0 1-2.8 0l-7-7V4h9.5l7.5 7.5a2 2 0 0 1 0 1.8z" />
          <circle cx="7.8" cy="7.8" r="1.3" />
        </svg>
      );
    case 'tree':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M12 3 6 11h3l-4 6h14l-4-6h3z" />
          <path d="M12 17v4" />
        </svg>
      );
    case 'usersAlt':
      return (
        <svg viewBox="0 0 24 24">
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
          <path d="M16 5.2a3 3 0 0 1 0 5.6M18 14.3c1.8.9 3 2.9 3 5.7" />
        </svg>
      );
    case 'photo':
      return (
        <svg viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="9.5" r="1.8" />
          <path d="m21 16-5-5-9 9" />
        </svg>
      );
    case 'scissorsAlt':
      return (
        <svg viewBox="0 0 24 24">
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M8.1 8.1 20 20M8.1 15.9 20 4" />
        </svg>
      );
    case 'smile':
      return (
        <svg viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 14.5a4.2 4.2 0 0 0 7 0" />
          <circle cx="9" cy="10" r=".9" fill="currentColor" stroke="none" />
          <circle cx="15" cy="10" r=".9" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'pencil':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
          <path d="m14 6 4 4" />
        </svg>
      );
    case 'dots':
      return (
        <svg viewBox="0 0 24 24">
          <circle cx="5" cy="18" r="2" />
          <circle cx="10" cy="7" r="2" />
          <circle cx="19" cy="14" r="2" />
          <path d="m6.4 16.2 2.8-7.4M11.6 8.3l5.8 4.4" />
        </svg>
      );
    case 'search':
      return (
        <svg viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.8-3.8" />
        </svg>
      );
    case 'wordGrid':
      return (
        <svg viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
        </svg>
      );
    case 'maze':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M4 4h16v16H4z" />
          <path d="M4 10h8V4M16 4v10h-6v6M12 10h4" />
        </svg>
      );
    case 'seal':
      return (
        <svg viewBox="0 0 24 24">
          <circle cx="12" cy="10" r="6" />
          <path d="m9 15.2-1 5.8 4-2 4 2-1-5.8" />
        </svg>
      );
  }
}

export function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m4 12.5 5 5 11-11" />
    </svg>
  );
}

export function CrossIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function ShieldCheckIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path d="M12 2.5 4.5 5.5v6c0 4.6 3.2 8.9 7.5 10 4.3-1.1 7.5-5.4 7.5-10v-6z" />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" />
    </svg>
  );
}

export function InstagramLogoIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.6" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function VerifiedBadgeIcon() {
  return (
    <svg
      className="insta__verified"
      viewBox="0 0 40 40"
      role="img"
      aria-label="Verificado"
    >
      <path
        fill="#0095F6"
        d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Z"
      />
      <path
        fill="#fff"
        d="m17.15 27.24-6.29-6.37 2.13-2.1 4.18 4.23 9.77-9.85 2.13 2.11z"
      />
    </svg>
  );
}
