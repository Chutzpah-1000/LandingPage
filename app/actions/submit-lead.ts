"use server";

import { headers } from "next/headers";
import { createServiceClient } from "@/lib/supabase/server";
import { pilotFormSchema, type PilotFormData } from "@/lib/schemas/pilot-form";

export type SubmitLeadResult =
  | { success: true }
  | { success: false; error: string; fieldErrors?: Partial<Record<keyof PilotFormData, string>> };

export async function submitLead(data: unknown): Promise<SubmitLeadResult> {
  const parsed = pilotFormSchema.safeParse(data);

  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof PilotFormData, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as keyof PilotFormData;
      fieldErrors[field] = issue.message;
    }
    return { success: false, error: "입력 내용을 확인해주세요", fieldErrors };
  }

  const referer = headers().get("referer") ?? "direct";
  const source = referer.includes("vercel.app") ? "vercel" : referer.includes("localhost") ? "local" : referer;

  const supabase = createServiceClient();
  const { error } = await supabase.from("landing_leads").insert({
    ...parsed.data,
    source,
  });

  if (error) {
    return { success: false, error: "저장 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요." };
  }

  return { success: true };
}
