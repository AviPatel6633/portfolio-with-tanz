import { assetUrl } from '../../api/axiosClient';
import { isSafeHref } from '../../utils/format';

/** Renders an <a> only for safe, non-empty URLs. Opens external links in a new tab. */
const ExternalLink = ({ href, children, ...props }) => {
  const url = assetUrl(href);
  if (!url || !isSafeHref(url)) return null;
  const external = /^https?:\/\//i.test(url);
  return (
    <a href={url} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...props}>
      {children}
    </a>
  );
};

export default ExternalLink;
