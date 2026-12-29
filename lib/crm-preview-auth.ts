import "server-only";

import { getVercelOidcToken } from "@vercel/oidc";

const TABLE_TEST_CMS_ORIGIN =
  "https://noida-phase1-crm-staging-6igjcibv7-rishu7-uxs-projects.vercel.app";

/** Permit this one protected TEST CMS deployment only in a Vercel Preview. */
export async function getCrmPreviewAuthHeader(cmsUrl: string): Promise<Record<string, string>> {
  if (process.env.VERCEL_ENV !== "preview") return {};
  if (cmsUrl !== TABLE_TEST_CMS_ORIGIN) throw new Error("CMS Preview target is not configured");

  const token = await getVercelOidcToken();
  if (!token) throw new Error("CMS Preview authentication is unavailable");
  return { "x-vercel-trusted-oidc-idp-token": token };
}
