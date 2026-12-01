import { ArrowIcon } from './Icons';

/**
 * Pill CTA with the sand arrow square used throughout the site.
 * Renders an anchor when `href` is present, otherwise a button.
 */
export default function Action({ href, onClick, children, variant = 'dark', size = 'md', className = '', ...rest }) {
  const Tag = href ? 'a' : 'button';
  const props = href ? { href } : { type: 'button' };

  return (
    <Tag
      {...props}
      onClick={onClick}
      className={`action action--${variant} action--${size} ${className}`.trim()}
      {...rest}
    >
      <span className="action__label">{children}</span>
      <span className="action__icon" aria-hidden="true">
        <ArrowIcon size={size === 'sm' ? 14 : 16} />
      </span>
    </Tag>
  );
}
