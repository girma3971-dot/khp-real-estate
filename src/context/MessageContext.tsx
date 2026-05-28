import React, { createContext, useContext, useState } from 'react';
import { Message } from '../types';

interface MessageContextType {
  messages: Message[];
  addMessage: (message: Omit<Message, 'id' | 'createdAt'>) => void;
  deleteMessage: (id: string) => void;
}

const MessageContext = createContext<MessageContextType | undefined>(undefined);

export function MessageProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      fullName: 'John Doe',
      email: 'john@example.com',
      phoneNumber: '+256700000000',
      message: 'I am interested in looking at the properties in Kololo. Please call me back.',
      createdAt: new Date().toISOString()
    }
  ]);

  const addMessage = (newMessageData: Omit<Message, 'id' | 'createdAt'>) => {
    const newMessage: Message = {
      ...newMessageData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    };
    setMessages(prev => [newMessage, ...prev]);
  };

  const deleteMessage = (id: string) => {
    setMessages(prev => prev.filter(p => p.id !== id));
  };

  return (
    <MessageContext.Provider value={{ messages, addMessage, deleteMessage }}>
      {children}
    </MessageContext.Provider>
  );
}

export function useMessages() {
  const context = useContext(MessageContext);
  if (context === undefined) {
    throw new Error('useMessages must be used within a MessageProvider');
  }
  return context;
}
