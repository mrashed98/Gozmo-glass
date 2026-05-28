export interface Friend {
  id: string;
  username: string;
  displayName: string;
  status: 'online' | 'in-game' | 'offline';
  game?: string;
  avatarColor: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
  type: 'text' | 'sticker' | 'emoji';
}

export interface ChatRoom {
  id: string;
  type: 'direct' | 'club' | 'lobby';
  name: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
  participantIds: string[];
}

export const FRIENDS: Friend[] = [
  { id: '1', username: 'alexg', displayName: 'Alex G', status: 'online', avatarColor: '#4EEBC8' },
  { id: '2', username: 'maya_p', displayName: 'Maya P', status: 'in-game', game: 'Imposter', avatarColor: '#F7C44A' },
  { id: '3', username: 'zach99', displayName: 'Zach', status: 'online', avatarColor: '#F87171' },
  { id: '4', username: 'sara_j', displayName: 'Sara J', status: 'in-game', game: 'Trivia', avatarColor: '#20C997' },
  { id: '5', username: 'mike_t', displayName: 'Mike T', status: 'offline', avatarColor: '#8BA5C8' },
  { id: '6', username: 'luna_x', displayName: 'Luna', status: 'online', avatarColor: '#FBBF24' },
  { id: '7', username: 'derek_v', displayName: 'Derek V', status: 'online', avatarColor: '#34D399' },
];

export const MOCK_MESSAGES: ChatMessage[] = [
  { id: '1', senderId: '1', text: 'GG last round!', timestamp: new Date(), type: 'text' },
  { id: '2', senderId: 'me', text: 'You were so obviously the imposter lol', timestamp: new Date(), type: 'text' },
  { id: '3', senderId: '1', text: 'I had you all fooled for 3 rounds 😤', timestamp: new Date(), type: 'text' },
  { id: '4', senderId: 'me', text: 'Rematch tonight?', timestamp: new Date(), type: 'text' },
  { id: '5', senderId: '1', text: 'Absolutely. 9pm?', timestamp: new Date(), type: 'text' },
];

export const CHAT_ROOMS: ChatRoom[] = [
  { id: '1', type: 'direct', name: 'Alex G', lastMessage: 'Absolutely. 9pm?', lastTime: '2m', unread: 1, participantIds: ['1'] },
  { id: '2', type: 'club', name: 'Game Night Crew', lastMessage: 'Who is down for mafia?', lastTime: '15m', unread: 4, participantIds: ['1','2','3'] },
  { id: '3', type: 'lobby', name: 'Trivia Lobby #4821', lastMessage: 'Starting in 2 minutes!', lastTime: '32m', unread: 0, participantIds: ['4','6'] },
  { id: '4', type: 'direct', name: 'Maya P', lastMessage: 'gg wp!', lastTime: '1h', unread: 0, participantIds: ['2'] },
  { id: '5', type: 'club', name: 'Nerd Club', lastMessage: 'Trivia score board is up', lastTime: '2h', unread: 2, participantIds: ['5','7'] },
];
