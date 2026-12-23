import { m as mailer } from "./mailer-RqF_7JKO.js";
import { jsxs, Fragment, jsx } from "react/jsx-runtime";
import { Trans, useLingui } from "@lingui/react";
import { Section, Text, Link, Html, Head, Body, Preview, Container, Img } from "react-email";
import { T as TemplateDocumentImage } from "./template-document-image-D8SIm-fk.js";
import { T as TemplateFooter, g as getI18nInstance, r as renderEmailWithI18N } from "./render-email-with-i18n-D-nlNDu4.js";
import { g as getEmailAssetUrl } from "./asset-url-BbtYtIQ6.js";
import { p as prismaWithReplicas, N as NEXT_PUBLIC_WEBAPP_URL, e as SUPPORT_EMAIL, D as DOCUMENSO_INTERNAL_EMAIL } from "./server-build-BSwRh0R9.js";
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
import "crypto";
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
const TemplateAccountDisabled = ({
  assetBaseUrl,
  supportEmail
}) => {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(TemplateDocumentImage, { className: "mt-6", assetBaseUrl }),
    /* @__PURE__ */ jsxs(Section, { className: "flex-row items-center justify-center", children: [
      /* @__PURE__ */ jsx(Text, { className: "mx-auto mb-0 max-w-[80%] text-center font-semibold text-foreground text-lg", children: /* @__PURE__ */ jsx(Trans, { .../*i18n*/
      {
        id: "gpBrTu"
      } }) }),
      /* @__PURE__ */ jsx(Text, { className: "mx-auto mt-2 mb-0 max-w-[80%] text-center text-base text-muted-foreground", children: /* @__PURE__ */ jsx(Trans, { .../*i18n*/
      {
        id: "29xYUz"
      } }) }),
      /* @__PURE__ */ jsx(Text, { className: "mx-auto mt-2 mb-0 max-w-[80%] text-center text-base text-muted-foreground", children: /* @__PURE__ */ jsx(Trans, { .../*i18n*/
      {
        id: "JgqH0U"
      } }) }),
      /* @__PURE__ */ jsx(Text, { className: "mx-auto mt-4 mb-2 max-w-[80%] text-center text-base text-muted-foreground", children: /* @__PURE__ */ jsx(Trans, { .../*i18n*/
      {
        id: "4pUcvQ",
        values: {
          supportEmail
        },
        components: {
          0: /* @__PURE__ */ jsx(Link, { href: `mailto:${supportEmail}`, className: "text-primary" })
        }
      } }) })
    ] })
  ] });
};
const AccountDisabledEmailTemplate = ({
  assetBaseUrl = "http://localhost:3002",
  supportEmail = "support@documenso.com"
}) => {
  const {
    _
  } = useLingui();
  const previewText = (
    /*i18n*/
    {
      id: "6L/ct9"
    }
  );
  return /* @__PURE__ */ jsxs(Html, { children: [
    /* @__PURE__ */ jsx(Head, {}),
    /* @__PURE__ */ jsxs(Body, { className: "mx-auto my-auto bg-background font-sans", children: [
      /* @__PURE__ */ jsx(Preview, { children: _(previewText) }),
      /* @__PURE__ */ jsxs(Section, { children: [
        /* @__PURE__ */ jsx(Container, { className: "mx-auto mt-8 mb-2 max-w-xl rounded-lg border border-border border-solid p-4 backdrop-blur-sm", children: /* @__PURE__ */ jsxs(Section, { children: [
          /* @__PURE__ */ jsx(Img, { src: getEmailAssetUrl(assetBaseUrl, "static/logo.png"), alt: "VeloSign", className: "mb-4 h-6" }),
          /* @__PURE__ */ jsx(TemplateAccountDisabled, { assetBaseUrl, supportEmail })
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
  const {
    userId,
    reason,
    envelopeId
  } = payload;
  const user = await prismaWithReplicas.user.findFirstOrThrow({
    where: {
      id: userId
    },
    select: {
      id: true,
      email: true,
      name: true,
      createdAt: true
    }
  });
  const assetBaseUrl = NEXT_PUBLIC_WEBAPP_URL() || "http://localhost:3000";
  const i18n = await getI18nInstance();
  await io.runTask("send-account-disabled-user-email", async () => {
    const template = createElement(AccountDisabledEmailTemplate, {
      assetBaseUrl,
      supportEmail: SUPPORT_EMAIL
    });
    const [html, text] = await Promise.all([renderEmailWithI18N(template), renderEmailWithI18N(template, {
      plainText: true
    })]);
    await mailer.sendMail({
      to: {
        address: user.email,
        name: user.name || ""
      },
      from: DOCUMENSO_INTERNAL_EMAIL,
      subject: i18n._(
        /*i18n*/
        {
          id: "6L/ct9"
        }
      ),
      html,
      text
    });
  });
  await io.runTask("send-account-disabled-support-email", async () => {
    await mailer.sendMail({
      to: SUPPORT_EMAIL,
      from: DOCUMENSO_INTERNAL_EMAIL,
      subject: i18n._(
        /*i18n*/
        {
          id: "UucuGS"
        }
      ),
      text: `
        An account was automatically disabled and the user has been notified.

        Reason: ${reason}
        User ID: ${user.id}
        User Email: ${user.email}
        User Created At: ${user.createdAt.toISOString()}
        Admin URL: ${NEXT_PUBLIC_WEBAPP_URL()}/admin/users/${user.id}
        Reported Envelope ID: ${envelopeId ?? "Unknown"}
      `
    });
  });
};
export {
  run
};
