import { useState, useEffect } from 'react';

export type Chat = {
  id: string;
  name: string;
  requestId: string;
  lastMessage?: string;
  lastTime?: number;
};

export type Message = {
  id: string;
  chatId: string;
  text: string;
  sender: 'me' | 'other';
  time: number;
  whatsapp?: string;
};

let chats: Chat[] = [];
let messages: Record<string, Message[]> = {};
const chatListeners = new Set<() => void>();
const msgListeners = new Map<string, Set<() => void>>();

function notifyChats() { chatListeners.forEach((l) => l()); }
function notifyMessages(chatId: string) {
  msgListeners.get(chatId)?.forEach((l) => l());
}

export function getOrCreateRequestChat(requestId: string, requesterName: string): Chat {
  const existing = chats.find((c) => c.requestId === requestId);
  if (existing) return existing;
  const chat: Chat = {
    id: `chat_${requestId}_${Date.now()}`,
    name: requesterName,
    requestId,
  };
  chats = [chat, ...chats];
  messages[chat.id] = [];
  notifyChats();
  return chat;
}

export function sendOfferMessage(chatId: string, text: string, whatsapp?: string) {
  const msg: Message = {
    id: `${Date.now()}${Math.random().toString(36).slice(2, 7)}`,
    chatId,
    text,
    sender: 'me',
    time: Date.now(),
    whatsapp,
  };
  messages[chatId] = [...(messages[chatId] ?? []), msg];
  const chat = chats.find((c) => c.id === chatId);
  if (chat) {
    chats = chats.map((c) =>
      c.id === chatId ? { ...c, lastMessage: text, lastTime: Date.now() } : c
    );
  }
  notifyChats();
  notifyMessages(chatId);
}

export function useChats() {
  const [, rerender] = useState({});
  useEffect(() => {
    const fn = () => rerender({});
    chatListeners.add(fn);
    return () => { chatListeners.delete(fn); };
  }, []);
  return { chats };
}

export function useChatMessages(chatId: string) {
  const [, rerender] = useState({});
  useEffect(() => {
    const fn = () => rerender({});
    if (!msgListeners.has(chatId)) msgListeners.set(chatId, new Set());
    msgListeners.get(chatId)!.add(fn);
    return () => { msgListeners.get(chatId)?.delete(fn); };
  }, [chatId]);

  function sendMessage(text: string) {
    if (!text.trim()) return;
    const msg: Message = {
      id: `${Date.now()}${Math.random().toString(36).slice(2, 7)}`,
      chatId,
      text: text.trim(),
      sender: 'me',
      time: Date.now(),
    };
    messages[chatId] = [...(messages[chatId] ?? []), msg];
    chats = chats.map((c) =>
      c.id === chatId ? { ...c, lastMessage: text.trim(), lastTime: Date.now() } : c
    );
    notifyChats();
    notifyMessages(chatId);
  }

  return { messages: messages[chatId] ?? [], sendMessage };
}
