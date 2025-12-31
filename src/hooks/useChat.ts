import { useEffect, useState } from "react";
import { sb } from "../lib/sendbird";
import { GroupChannelHandler } from "@sendbird/chat/groupChannel";
import type { GroupChannel } from "@sendbird/chat/groupChannel";
import type { BaseMessage } from "@sendbird/chat/message";

export function useChat(channel: GroupChannel | null) {
  const [messages, setMessages] = useState<BaseMessage[]>([]);

  useEffect(() => {
    if (!channel) return;

    channel
      .getMessagesByTimestamp(Date.now(), {
        prevResultSize: 50,
        nextResultSize: 0,
      })
      .then((msgs) => {
        setMessages(msgs);
      });

    const handlerId = `chat-${channel.url}`;

    const handler = new GroupChannelHandler({
      onMessageReceived: (_, message) => {
        setMessages((prev) => [...prev, message]);
      },
    });

    sb.groupChannel.addGroupChannelHandler(handlerId, handler);

    return () => {
      sb.groupChannel.removeGroupChannelHandler(handlerId);
    };
  }, [channel]);

  const sendMessage = (text: string) => {
    if (!channel) return;
    if (!text.trim()) return;

    channel
      .sendUserMessage({ message: text })
      .onSucceeded((msg) => {
        setMessages((prev) => [...prev, msg]);
      })
      .onFailed((err) => {
        console.error("send failed", err);
      });
  };

  return { messages, sendMessage };
}
