import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Avatar } from '../../components/Avatar';
import { Icon } from '../../components/Icon';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '../../theme';
import { MOCK_MESSAGES, FRIENDS } from '../../data';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'ChatRoom'>;

const STICKERS = ['😂', '🔥', '👏', '💀', '🎉', '🤣', '😭', '💯'];

export const ChatRoomScreen: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { roomId } = route.params;
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [draft, setDraft] = useState('');
  const [showStickers, setShowStickers] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  const friend = FRIENDS.find(f => f.id === '1');

  const sendMessage = () => {
    if (!draft.trim()) return;
    const newMsg = {
      id: Date.now().toString(),
      senderId: 'me',
      text: draft.trim(),
      timestamp: new Date(),
      type: 'text' as const,
    };
    setMessages(prev => [...prev, newMsg]);
    setDraft('');
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const sendSticker = (sticker: string) => {
    const newMsg = {
      id: Date.now().toString(),
      senderId: 'me',
      text: sticker,
      timestamp: new Date(),
      type: 'sticker' as const,
    };
    setMessages(prev => [...prev, newMsg]);
    setShowStickers(false);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <LinearGradient colors={[Colors.bgVoid, Colors.bgBase]} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
        keyboardVerticalOffset={0}>

        {/* Header */}
        <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
            <Icon name="arrowLeft" size={22} color={Colors.fg1} />
          </TouchableOpacity>
          {friend && (
            <View style={styles.headerInfo}>
              <Avatar name={friend.displayName} size={38} color={friend.avatarColor} status={friend.status} />
              <View>
                <Text style={styles.headerName}>{friend.displayName}</Text>
                <Text style={[
                  styles.headerStatus,
                  { color: friend.status === 'online' ? Colors.gain : friend.status === 'in-game' ? Colors.gold : Colors.fg3 },
                ]}>
                  {friend.status === 'in-game' ? `Playing ${friend.game}` : friend.status}
                </Text>
              </View>
            </View>
          )}
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerBtn} onPress={() => {}} activeOpacity={0.7}>
              <Icon name="gamepad" size={20} color={Colors.fg2} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerBtn} onPress={() => {}} activeOpacity={0.7}>
              <Icon name="more" size={20} color={Colors.fg2} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollRef}
          style={styles.messageList}
          contentContainerStyle={styles.messageListContent}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: false })}>

          <Text style={styles.dateDivider}>Today</Text>

          {messages.map((msg, i) => {
            const isMe = msg.senderId === 'me';
            const isSticker = msg.type === 'sticker';
            const showAvatar = !isMe && (i === 0 || messages[i - 1]?.senderId !== msg.senderId);

            return (
              <View
                key={msg.id}
                style={[styles.messageRow, isMe ? styles.messageRowMe : styles.messageRowThem]}>
                {!isMe && (
                  <View style={styles.avatarSlot}>
                    {showAvatar && friend && (
                      <Avatar name={friend.displayName} size={28} color={friend.avatarColor} />
                    )}
                  </View>
                )}
                <View style={styles.bubbleWrap}>
                  {isSticker ? (
                    <Text style={styles.stickerText}>{msg.text}</Text>
                  ) : (
                    <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleThem]}>
                      <Text style={[styles.bubbleText, isMe ? styles.bubbleTextMe : styles.bubbleTextThem]}>
                        {msg.text}
                      </Text>
                    </View>
                  )}
                  <Text style={[styles.msgTime, isMe && { textAlign: 'right' }]}>
                    {formatTime(msg.timestamp)}
                  </Text>
                </View>
              </View>
            );
          })}
        </ScrollView>

        {/* Sticker tray */}
        {showStickers && (
          <View style={styles.stickerTray}>
            {STICKERS.map(s => (
              <TouchableOpacity key={s} onPress={() => sendSticker(s)} activeOpacity={0.7} style={styles.stickerBtn}>
                <Text style={styles.stickerEmoji}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Composer */}
        <View style={[styles.composer, { paddingBottom: insets.bottom + 8 }]}>
          <TouchableOpacity
            onPress={() => setShowStickers(!showStickers)}
            style={styles.composerBtn}
            activeOpacity={0.7}>
            <Icon name="smile" size={22} color={showStickers ? Colors.orb : Colors.fg2} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.composerBtn} activeOpacity={0.7} onPress={() => {}}>
            <Icon name="image" size={22} color={Colors.fg2} />
          </TouchableOpacity>
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.composerInput}
              placeholder="Message..."
              placeholderTextColor={Colors.fg3}
              value={draft}
              onChangeText={setDraft}
              multiline
              maxLength={500}
            />
          </View>
          {draft.trim() ? (
            <TouchableOpacity style={styles.sendBtn} onPress={sendMessage} activeOpacity={0.8}>
              <Icon name="send" size={18} color={Colors.bgVoid} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.composerBtn} activeOpacity={0.7} onPress={() => {}}>
              <Icon name="mic" size={22} color={Colors.fg2} />
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSubtle,
    gap: 12,
  },
  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -8,
  },
  headerInfo: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerName: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.fg1 },
  headerStatus: { fontSize: FontSize.xs },
  headerActions: { flexDirection: 'row', gap: 4 },
  headerBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageList: { flex: 1 },
  messageListContent: { paddingHorizontal: Spacing.xl, paddingVertical: 16, gap: 4 },
  dateDivider: {
    fontSize: FontSize.xs,
    color: Colors.fg3,
    textAlign: 'center',
    marginVertical: 12,
    backgroundColor: Colors.bgSurface,
    alignSelf: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  messageRow: {
    flexDirection: 'row',
    marginVertical: 2,
    gap: 8,
  },
  messageRowMe: { justifyContent: 'flex-end' },
  messageRowThem: { justifyContent: 'flex-start' },
  avatarSlot: { width: 28, alignItems: 'flex-start', justifyContent: 'flex-end' },
  bubbleWrap: { maxWidth: '75%', gap: 3 },
  bubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
  },
  bubbleMe: {
    backgroundColor: Colors.orb,
    borderBottomRightRadius: 4,
  },
  bubbleThem: {
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    borderBottomLeftRadius: 4,
  },
  bubbleText: { fontSize: FontSize.md, lineHeight: 22 },
  bubbleTextMe: { color: Colors.bgVoid, fontWeight: FontWeight.medium },
  bubbleTextThem: { color: Colors.fg1 },
  stickerText: { fontSize: 40 },
  msgTime: { fontSize: 10, color: Colors.fg3, paddingHorizontal: 4 },
  stickerTray: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.xl,
    paddingVertical: 12,
    backgroundColor: Colors.bgSurface,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
    gap: 8,
  },
  stickerBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.bgRaised,
    borderRadius: Radius.md,
  },
  stickerEmoji: { fontSize: 24 },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: Spacing.xl,
    paddingTop: 10,
    gap: 8,
    backgroundColor: Colors.bgSurface,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
  },
  composerBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 2,
  },
  inputWrap: {
    flex: 1,
    backgroundColor: Colors.bgRaised,
    borderRadius: Radius.lg,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    minHeight: 40,
    maxHeight: 120,
  },
  composerInput: {
    fontSize: FontSize.md,
    color: Colors.fg1,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.orb,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
