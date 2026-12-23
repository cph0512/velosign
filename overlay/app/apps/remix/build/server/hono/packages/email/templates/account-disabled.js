import { useLingui } from '@lingui/react';
import { Html, Head, Body, Preview, Section, Container, Img } from 'react-email';
import { TemplateAccountDisabled } from '../template-components/template-account-disabled.js';
import { TemplateFooter } from '../template-components/template-footer.js';
import { getEmailAssetUrl } from '../utils/asset-url.js';
import { jsxs, jsx } from 'react/jsx-runtime';

const AccountDisabledEmailTemplate = ({
  assetBaseUrl = 'http://localhost:3002',
  supportEmail = 'support@documenso.com'
}) => {
  const {
    _
  } = useLingui();
  const previewText =
  /*i18n*/
  {
    id: "6L/ct9"
  };
  return /*#__PURE__*/jsxs(Html, {
    children: [/*#__PURE__*/jsx(Head, {}), /*#__PURE__*/jsxs(Body, {
      className: "mx-auto my-auto bg-background font-sans",
      children: [/*#__PURE__*/jsx(Preview, {
        children: _(previewText)
      }), /*#__PURE__*/jsxs(Section, {
        children: [/*#__PURE__*/jsx(Container, {
          className: "mx-auto mt-8 mb-2 max-w-xl rounded-lg border border-border border-solid p-4 backdrop-blur-sm",
          children: /*#__PURE__*/jsxs(Section, {
            children: [/*#__PURE__*/jsx(Img, {
              src: getEmailAssetUrl(assetBaseUrl, 'static/logo.png'),
              alt: "VeloSign",
              className: "mb-4 h-6"
            }), /*#__PURE__*/jsx(TemplateAccountDisabled, {
              assetBaseUrl: assetBaseUrl,
              supportEmail: supportEmail
            })]
          })
        }), /*#__PURE__*/jsx("div", {
          className: "mx-auto mt-12 max-w-xl"
        }), /*#__PURE__*/jsx(Container, {
          className: "mx-auto max-w-xl",
          children: /*#__PURE__*/jsx(TemplateFooter, {
            isDocument: false
          })
        })]
      })]
    })]
  });
};

export { AccountDisabledEmailTemplate };
//# sourceMappingURL=account-disabled.js.map
