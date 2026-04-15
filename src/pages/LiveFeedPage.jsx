import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { fetchChatMessages, sendChatMessage } from "../services/api";
import { echo } from "../services/echo.js";

export default function LiveFeedPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("");
  const bottomRef = useRef(null);

  const isAdmin = user?.role === "admin";

  useEffect(() => {
    const loadMessages = async () => {
      try {
        const data = await fetchChatMessages();
        setMessages(
          data.map((msg) => ({
            ...msg,
            id: msg.id || msg._id || `${msg.sender_id}-${msg.created_at}`,
          }))
        );
      } catch (err) {
        setError("No se pudieron cargar los mensajes.");
      }
    };

    loadMessages();
  }, []);

  useEffect(() => {
    const channel = echo.channel("chat-support");

    channel.listen(".chat.message.sent", (event) => {
      console.log("Mensaje en vivo recibido:", event);

      setMessages((prev) => {
        const eventId = event.id || `${event.sender_id}-${event.created_at}`;
        const exists = prev.some((item) => item.id === eventId);

        if (exists) return prev;

        return [
          ...prev,
          {
            ...event,
            id: eventId,
          },
        ];
      });
    });

    return () => {
      echo.leave("chat-support");
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const conversationUsers = useMemo(() => {
    if (!isAdmin) return [];

    const map = new Map();

    messages.forEach((msg) => {
      if (msg.sender_role !== "admin" && msg.sender_id) {
        map.set(msg.sender_id, {
          id: msg.sender_id,
          name: msg.sender_name || "Usuario",
        });
      }

      if (msg.receiver_role !== "admin" && msg.receiver_id) {
        map.set(msg.receiver_id, {
          id: msg.receiver_id,
          name: msg.receiver_name || "Usuario",
        });
      }
    });

    return Array.from(map.values());
  }, [messages, isAdmin]);

  const visibleMessages = useMemo(() => {
    if (!user) return [];

    if (!isAdmin) {
      return messages.filter(
        (msg) => msg.sender_id === user.id || msg.receiver_id === user.id
      );
    }

    if (!selectedUserId) return messages;

    return messages.filter(
      (msg) =>
        msg.sender_id === selectedUserId || msg.receiver_id === selectedUserId
    );
  }, [messages, user, isAdmin, selectedUserId]);

  const handleSend = async (e) => {
    e.preventDefault();
    setError("");

    const cleanText = text.trim();
    if (!cleanText) return;

    try {
      const payload = { message: cleanText };

      if (isAdmin) {
        if (!selectedUserId) {
          setError("Selecciona un usuario para responder.");
          return;
        }
        payload.receiver_id = selectedUserId;
      }

      await sendChatMessage(payload);
      setText("");
    } catch (err) {
      setError(err.response?.data?.message || "No se pudo enviar el mensaje.");
    }
  };

  return (
    <section className="live-wrap">
      <div className="live-card">
        <h2 className="live-title">
          {isAdmin ? "Chat de soporte (Administrador)" : "Chat con administrador"}
        </h2>

        <p className="live-subtitle">
          Los mensajes aparecen en vivo sin refrescar la página.
        </p>

        {isAdmin && (
          <div style={{ marginTop: 18, marginBottom: 16 }}>
            <label style={{ display: "block", marginBottom: 8, fontWeight: 700 }}>
              Seleccionar conversación
            </label>
            <select
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              style={{
                width: "100%",
                maxWidth: 360,
                borderRadius: 16,
                border: "none",
                padding: "14px 16px",
                fontSize: 16,
              }}
            >
              <option value="">Todas las conversaciones</option>
              {conversationUsers.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div
          style={{
            minHeight: 320,
            maxHeight: 420,
            overflowY: "auto",
            padding: 16,
            borderRadius: 20,
            background: "rgba(255,255,255,0.78)",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            marginTop: 20,
          }}
        >
          {visibleMessages.length === 0 ? (
            <div className="live-item">Aún no hay mensajes.</div>
          ) : (
            visibleMessages.map((msg, index) => {
              const mine = msg.sender_id === user?.id;

              return (
                <div
                  key={msg.id || index}
                  style={{
                    alignSelf: mine ? "flex-end" : "flex-start",
                    maxWidth: "75%",
                    background: mine
                      ? "linear-gradient(135deg, #8c2bff, #53b6ff)"
                      : "rgba(255,255,255,0.92)",
                    color: mine ? "#fff" : "#17324d",
                    padding: "12px 16px",
                    borderRadius: 18,
                    boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
                    animation: "fadeInUp 0.25s ease",
                  }}
                >
                  <div style={{ fontWeight: 800, marginBottom: 4 }}>
                    {msg.sender_name || "Usuario"}
                  </div>
                  <div>{msg.message}</div>
                </div>
              );
            })
          )}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={handleSend}
          style={{
            display: "flex",
            gap: 12,
            marginTop: 16,
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Escribe tu mensaje..."
            style={{
              flex: 1,
              minWidth: 260,
              borderRadius: 18,
              border: "none",
              padding: "16px 18px",
              fontSize: 16,
            }}
          />

          <button type="submit" className="btn btn-primary">
            Enviar
          </button>
        </form>

        {error && (
          <div className="activity-feedback error" style={{ marginTop: 12 }}>
            {error}
          </div>
        )}
      </div>
    </section>
  );
}