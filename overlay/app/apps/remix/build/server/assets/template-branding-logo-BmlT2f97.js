import { jsx } from "react/jsx-runtime";
import { Img, Link } from "react-email";
import { u as useBranding, b as getSafeBrandingUrl } from "./render-email-with-i18n-D-nlNDu4.js";
import { g as getEmailAssetUrl } from "./asset-url-BbtYtIQ6.js";
const TemplateBrandingLogo = ({
  assetBaseUrl,
  className = "mb-4 h-6"
}) => {
  const branding = useBranding();
  const hasCustomBrandingLogo = branding.brandingEnabled && Boolean(branding.brandingLogo);
  if (!hasCustomBrandingLogo) {
    const documensoLogoUrl = getEmailAssetUrl(assetBaseUrl, "static/logo.png");
    return /* @__PURE__ */ jsx(Img, { src: documensoLogoUrl, alt: "VeloSign", className });
  }
  const brandingLogo = /* @__PURE__ */ jsx(Img, { src: branding.brandingLogo, alt: "Branding Logo", className });
  const safeBrandingUrl = getSafeBrandingUrl(branding.brandingUrl);
  if (!safeBrandingUrl) {
    return brandingLogo;
  }
  return /* @__PURE__ */ jsx(Link, { href: safeBrandingUrl, target: "_blank", children: brandingLogo });
};
export {
  TemplateBrandingLogo as T
};
