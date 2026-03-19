"use client";

import { useState, useEffect } from "react";
import { useHasMounted } from "@/lib/hooks";
import {
  LiveKitRoom,
  VideoConference,
  RoomAudioRenderer,
} from "@livekit/components-react";
import "@livekit/components-styles";

interface Props {
  roomId: string; // The specific VUVU product room
}

export default function VuvuLiveDemo({ roomId }: Props) {
  const [token, setToken] = useState<string | null>(null);
  const isMounted = useHasMounted();

  // Fetch the access token from our Next.js API
  useEffect(() => {
    (async () => {
      try {
        const resp = await fetch(
          `/api/livekit/token?room=${roomId}&identity=user-${Math.random()
            .toString(36)
            .substring(7)}`
        );
        const data = await resp.json();
        setToken(data.token);
      } catch (e) {
        console.error("Failed to connect to VUVU Live", e);
      }
    })();
  }, [roomId]);

  if (!isMounted) return <div className="h-[400px] bg-gray-900 animate-pulse rounded-xl" />;

  if (!token)
    return (
      <div className="text-white animate-pulse bg-gray-900 h-[400px] flex items-center justify-center rounded-xl">
        Connecting to VUVU Wireless Stream...
      </div>
    );

  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
      <LiveKitRoom
        video={false} // We are consuming the stream, not necessarily sending ours
        audio={true}
        token={token}
        serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL || ""}
        data-lk-theme="default"
        style={{ height: "100%" }}
      >
        {/* Spatial Audio Renderer - Crucial for "VUVU Sound" */}
        <RoomAudioRenderer />

        {/* The Product Stream View */}
        <VideoConference />

        {/* Custom VUVU Overlay */}
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
            LIVE DEMO
          </span>
        </div>
      </LiveKitRoom>
    </div>
  );
}
