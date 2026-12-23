import { m as mailer } from "./mailer-RqF_7JKO.js";
import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { Trans, useLingui } from "@lingui/react";
import { Section, Text, Button, Link, Html, Head, Body, Preview, Container, Img } from "react-email";
import { T as TemplateDocumentImage } from "./template-document-image-D8SIm-fk.js";
import { T as TemplateFooter, r as renderEmailWithI18N, g as getI18nInstance } from "./render-email-with-i18n-D-nlNDu4.js";
import { g as getEmailAssetUrl } from "./asset-url-BbtYtIQ6.js";
import { p as prismaWithReplicas, O as ONE_DAY, N as NEXT_PUBLIC_WEBAPP_URL, D as DOCUMENSO_INTERNAL_EMAIL } from "./server-build-BSwRh0R9.js";
import crypto from "crypto";
import { createElement } from "react";
import "@documenso/nodemailer-resend";
import "nodemailer";
import "colord";
import "@react-email/render";
import "@lingui/core";
import "node:stream";
import "zod";
import "ts-pattern";
import "@react-router/node";
import "isbot";
import "react-dom/server";
import "react-router";
import "mailchecker";
import "@prisma/client";
import "@prisma/extension-read-replicas";
import "kysely";
import "prisma-extension-kysely";
import "@oslojs/crypto/sha2";
import "@oslojs/encoding";
import "hono/cookie";
import "hono/client";
import "superjson";
import "@trpc/client";
import "@tanstack/react-query";
import "@trpc/react-query";
import "luxon";
import "@vvo/tzdb";
import "hono/factory";
import "pino";
import "@node-rs/bcrypt";
import "node:module";
import "node:path";
import "@bull-board/api";
import "@bull-board/api/bullMQAdapter";
import "@bull-board/hono";
import "@hono/node-server/serve-static";
import "@noble/hashes/sha2";
import "bullmq";
import "hono";
import "ioredis";
import "inngest";
import "inngest/hono";
import "cron-parser";
import "@noble/ciphers/chacha";
import "@noble/ciphers/utils";
import "@noble/ciphers/webcrypto";
import "nanoid";
import "@trpc/server";
import "@radix-ui/react-toast";
import "class-variance-authority";
import "lucide-react";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-tooltip";
import "nuqs/adapters/react-router/v7";
import "remix-themes";
import "hono/context-storage";
import "@radix-ui/react-slot";
import "framer-motion";
import "remeda";
import "cmdk";
import "@radix-ui/react-dialog";
import "react-hotkeys-hook";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "node:fs/promises";
import "react-icons/fa6";
import "@radix-ui/react-collapsible";
import "@radix-ui/react-select";
import "nuqs";
import "@radix-ui/react-checkbox";
import "react-hook-form";
import "@radix-ui/react-label";
import "@hookform/resolvers/zod";
import "@tanstack/react-table";
import "@scure/base";
import "@radix-ui/react-accordion";
import "ua-parser-js";
import "@radix-ui/react-popover";
import "@radix-ui/react-alert-dialog";
import "@radix-ui/react-radio-group";
import "@radix-ui/react-progress";
import "@radix-ui/react-switch";
import "@radix-ui/react-separator";
import "react-colorful";
import "recharts";
import "@radix-ui/react-hover-card";
import "@radix-ui/react-scroll-area";
import "react-day-picker";
import "@radix-ui/react-tabs";
import "prop-types";
import "file-selector";
import "attr-accept";
import "papaparse";
import "perfect-freehand";
import "input-otp";
import "react-dom";
import "uqr";
import "@simplewebauthn/browser";
import "konva";
import "@radix-ui/react-slider";
import "react-call";
import "@hello-pangea/dnd";
import "react-rnd";
import "fflate";
import "zod-form-data";
import "@azure/storage-blob";
import "@sindresorhus/slugify";
import "@aws-sdk/client-s3";
import "@libpdf/core";
import "@noble/hashes/legacy";
import "p-map";
import "@documenso/skia-canvas";
import "konva/lib/_CoreInternals";
import "@noble/hashes/hmac";
import "@noble/hashes/sha256";
import "oslo/otp";
import "node:dns/promises";
import "node:crypto";
import "@simplewebauthn/server";
import "@simplewebauthn/server/helpers";
import "react-icons/fc";
import "hono/utils/cookie";
import "@marsidev/react-turnstile";
import "sharp";
import "satori";
import "node:fs";
import "stripe";
import "posthog-node";
import "jose";
const TemplateAdminUserCreated = ({
  resetPasswordLink,
  assetBaseUrl
}) => {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(TemplateDocumentImage, { className: "mt-6", assetBaseUrl }),
    /* @__PURE__ */ jsxs(Section, { className: "flex-row items-center justify-center", children: [
      /* @__PURE__ */ jsx(Text, { className: "mx-auto mb-0 max-w-[80%] text-center font-semibold text-foreground text-lg", children: /* @__PURE__ */ jsx(Trans, { .../*i18n*/
      {
        id: "AJn4Lp"
      } }) }),
      /* @__PURE__ */ jsx(Text, { className: "my-1 text-center text-base text-muted-foreground", children: /* @__PURE__ */ jsx(Trans, { .../*i18n*/
      {
        id: "pz9XDv"
      } }) }),
      /* @__PURE__ */ jsx(Text, { className: "my-1 text-center text-base text-muted-foreground", children: /* @__PURE__ */ jsx(Trans, { .../*i18n*/
      {
        id: "DCVzkq"
      } }) }),
      /* @__PURE__ */ jsxs(Section, { className: "mt-8 mb-6 text-center", children: [
        /* @__PURE__ */ jsx(Button, { className: "inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-center font-medium text-primary-foreground text-sm no-underline", href: resetPasswordLink, children: /* @__PURE__ */ jsx(Trans, { .../*i18n*/
        {
          id: "2gHjVM"
        } }) }),
        /* @__PURE__ */ jsx(Text, { className: "mt-8 text-center text-muted-foreground text-sm italic", children: /* @__PURE__ */ jsx(Trans, { .../*i18n*/
        {
          id: "AeTf6l",
          values: {
            resetPasswordLink
          }
        } }) })
      ] }),
      /* @__PURE__ */ jsx(Section, { className: "mt-8", children: /* @__PURE__ */ jsx(Text, { className: "text-center text-muted-foreground text-sm", children: /* @__PURE__ */ jsx(Trans, { .../*i18n*/
      {
        id: "oAJIP1",
        components: {
          0: /* @__PURE__ */ jsx(Link, { href: "mailto:support@documenso.com", className: "text-primary" })
        }
      } }) }) })
    ] })
  ] });
};
const AdminUserCreatedTemplate = ({
  resetPasswordLink,
  assetBaseUrl = "http://localhost:3002"
}) => {
  const {
    _
  } = useLingui();
  const previewText = (
    /*i18n*/
    {
      id: "eY6+MB"
    }
  );
  return /* @__PURE__ */ jsxs(Html, { children: [
    /* @__PURE__ */ jsx(Head, {}),
    /* @__PURE__ */ jsxs(Body, { className: "mx-auto my-auto bg-background font-sans", children: [
      /* @__PURE__ */ jsx(Preview, { children: _(previewText) }),
      /* @__PURE__ */ jsxs(Section, { children: [
        /* @__PURE__ */ jsx(Container, { className: "mx-auto mt-8 mb-2 max-w-xl rounded-lg border border-border border-solid p-4 backdrop-blur-sm", children: /* @__PURE__ */ jsxs(Section, { children: [
          /* @__PURE__ */ jsx(Img, { src: getEmailAssetUrl(assetBaseUrl, "static/logo.png"), alt: "VeloSign", className: "mb-4 h-6" }),
          /* @__PURE__ */ jsx(TemplateAdminUserCreated, { resetPasswordLink, assetBaseUrl })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "mx-auto mt-12 max-w-xl" }),
        /* @__PURE__ */ jsx(Container, { className: "mx-auto max-w-xl", children: /* @__PURE__ */ jsx(TemplateFooter, { isDocument: false }) })
      ] })
    ] })
  ] });
};
const run = async ({
  payload,
  io
}) => {
  const user = await prismaWithReplicas.user.findFirstOrThrow({
    where: {
      id: payload.userId
    }
  });
  const token = await io.runTask(`create-password-reset-token`, async () => {
    const passwordResetToken = await prismaWithReplicas.passwordResetToken.create({
      data: {
        token: crypto.randomBytes(18).toString("hex"),
        expiry: new Date(Date.now() + ONE_DAY),
        userId: user.id
      }
    });
    return passwordResetToken.token;
  });
  const assetBaseUrl = NEXT_PUBLIC_WEBAPP_URL() || "http://localhost:3000";
  const resetPasswordLink = `${assetBaseUrl}/reset-password/${token}`;
  const emailTemplate = createElement(AdminUserCreatedTemplate, {
    assetBaseUrl,
    resetPasswordLink
  });
  const [html, text] = await Promise.all([renderEmailWithI18N(emailTemplate), renderEmailWithI18N(emailTemplate, {
    plainText: true
  })]);
  const i18n = await getI18nInstance();
  return mailer.sendMail({
    to: {
      address: user.email,
      name: user.name || ""
    },
    from: DOCUMENSO_INTERNAL_EMAIL,
    subject: i18n._(
      /*i18n*/
      {
        id: "X3nSKn"
      }
    ),
    html,
    text
  });
};
export {
  run
};
