export default function Brand({ compact = false }) {
  return <a className={`brand ${compact ? 'brand-compact' : ''}`} href={compact ? '/customers' : '/'} aria-label="Meridian home"><span className="brand-symbol">m</span>{!compact && <span>meridian<span className="brand-period">.</span></span>}</a>;
}
