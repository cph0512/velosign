import { Img, Link } from 'react-email';
import { useBranding } from '../providers/branding.js';
import { getEmailAssetUrl } from '../utils/asset-url.js';
import { getSafeBrandingUrl } from '../utils/branding-url.js';
import { jsx } from 'react/jsx-runtime';

const TemplateBrandingLogo = ({
  assetBaseUrl,
  className = 'mb-4 h-6'
}) => {
  const branding = useBranding();
  const hasCustomBrandingLogo = branding.brandingEnabled && Boolean(branding.brandingLogo);
  if (!hasCustomBrandingLogo) {
    const documensoLogoUrl = getEmailAssetUrl(assetBaseUrl, 'static/logo.png');
    return /*#__PURE__*/jsx(Img, {
      src: documensoLogoUrl,
      alt: "VeloSign",
      className: className
    });
  }
  const brandingLogo = /*#__PURE__*/jsx(Img, {
    src: branding.brandingLogo,
    alt: "Branding Logo",
    className: className
  });
  const safeBrandingUrl = getSafeBrandingUrl(branding.brandingUrl);
  if (!safeBrandingUrl) {
    return brandingLogo;
  }
  return /*#__PURE__*/jsx(Link, {
    href: safeBrandingUrl,
    target: "_blank",
    children: brandingLogo
  });
};

export { TemplateBrandingLogo };
//# sourceMappingURL=template-branding-logo.js.map
