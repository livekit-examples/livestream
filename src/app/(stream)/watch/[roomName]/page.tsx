import { getLiveKitEnv } from "@/lib/env";
import { redirect } from "next/navigation";
import WatchPageImpl from "./page.client";

interface PageProps {
  params: Promise<{
    roomName: string;
  }>;
}

export default async function WatchPage({ params }: PageProps) {
  const { roomName } = await params;
  if (!roomName) {
    redirect("/");
  }

  const serverUrl = getLiveKitEnv().httpUrl;

  return <WatchPageImpl roomName={roomName} serverUrl={serverUrl} />;
}
