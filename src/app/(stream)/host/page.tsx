import { getLiveKitEnv } from "@/lib/env";
import { redirect } from "next/navigation";
import HostPageImpl from "./page.client";

interface PageProps {
  searchParams: Promise<{
    at: string | undefined;
    rt: string | undefined;
  }>;
}

export default async function HostPage({ searchParams }: PageProps) {
  const { at, rt } = await searchParams;
  if (!at || !rt) {
    redirect("/");
  }

  const serverUrl = getLiveKitEnv().httpUrl;

  return <HostPageImpl authToken={at} roomToken={rt} serverUrl={serverUrl} />;
}
