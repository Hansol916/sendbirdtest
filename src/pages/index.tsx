import { useEffect, useState } from "react";
import type { GroupChannel } from "@sendbird/chat/groupChannel";
import type { BaseMessage, UserMessage } from "@sendbird/chat/message";

import { getOrCreateChannel } from "../lib/channel";
import { useChat } from "../hooks/useChat";

function isUserMessage(m: BaseMessage): m is UserMessage {
  return m.messageType === "user";
}

export default function Home() {
  const [myId, setMyId] = useState("");
  const [targetId, setTargetId] = useState("");
  const [channel, setChannel] = useState<GroupChannel | null>(null);
  const [text, setText] = useState("");

  const { messages, sendMessage } = useChat(channel);

  const startChat = async () => {
    const ch = await getOrCreateChannel(myId, targetId);
    setChannel(ch);
  };

  // 아직 로그인 안 했을 때
  if (!channel) {
    return (
      <div style={{ maxWidth: 300, margin: "100px auto" }}>
        <h3>Login</h3>
        <input
          placeholder="My ID"
          value={myId}
          onChange={(e) => setMyId(e.target.value)}
        />
        <input
          placeholder="Target ID"
          value={targetId}
          onChange={(e) => setTargetId(e.target.value)}
        />
        <button onClick={startChat}>Start Chat</button>
      </div>
    );
  }

  // 채팅 화면
  return (
    <div style={{ maxWidth: 400, margin: "40px auto" }}>
      <h2>1:1 Chat</h2>

      <div
        style={{
          border: "1px solid #ccc",
          height: 300,
          overflowY: "auto",
          padding: 8,
        }}
      >
        {messages.filter(isUserMessage).map((m) => (
          <div key={m.messageId}>
            <b>{m.sender.userId}:</b> {m.message}
          </div>
        ))}
      </div>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            sendMessage(text);
            setText("");
          }
        }}
        placeholder="메시지를 입력하세요"
      />
    </div>
  );
}
