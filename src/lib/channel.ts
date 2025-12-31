import { sb } from "./sendbird";

export async function getOrCreateChannel(myId: string, targetId: string) {
  await sb.connect(myId);

  const channel = await sb.groupChannel.createChannel({
    invitedUserIds: [targetId],
    isDistinct: true, // 🔥 1:1 핵심
  });

  return channel;
}
