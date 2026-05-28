import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Avatar } from '../../components/Avatar';
import { Icon } from '../../components/Icon';
import { Colors, FontSize, FontWeight, Spacing, Radius } from '../../theme';
import { CHAT_ROOMS, FRIENDS } from '../../data';
import { MainTabParamList } from '../../navigation/TabNavigator';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Chat'>,
  NativeStackScreenProps<RootStackParamList>
>;

type TabType = 'Direct' | 'Clubs' | 'Lobby';
const TABS: TabType[] = ['Direct', 'Clubs', 'Lobby'];

export const ChatListScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('Direct');

  const filteredRooms = CHAT_ROOMS.filter(r => {
    const tabMatch = activeTab === 'Direct' ? r.type === 'direct'
      : activeTab === 'Clubs' ? r.type === 'club'
      : r.type === 'lobby';
    const searchMatch = !search || r.name.toLowerCase().includes(search.toLowerCase());
    return tabMatch && searchMatch;
  });

  const totalUnread = CHAT_ROOMS.reduce((sum, r) => sum + r.unread, 0);

  return (
    <LinearGradient colors={[Colors.bgVoid, Colors.bgBase]} style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={[styles.content, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 90 }]}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>
            Messages
            {totalUnread > 0 && (
              <Text style={styles.unreadBadge}> {totalUnread}</Text>
            )}
          </Text>
          <TouchableOpacity style={styles.composeBtn} onPress={() => {}} activeOpacity={0.7}>
            <Icon name="pencil" size={20} color={Colors.orb} />
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchBar}>
          <Icon name="search" size={18} color={Colors.fg3} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search messages..."
            placeholderTextColor={Colors.fg3}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          {TABS.map(tab => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[styles.tab, activeTab === tab && styles.tabActive]}
              activeOpacity={0.7}>
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
              {activeTab === tab && <View style={styles.tabIndicator} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Chat list */}
        <ScrollView showsVerticalScrollIndicator={false}>
          {filteredRooms.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyEmoji}>💬</Text>
              <Text style={styles.emptyText}>No conversations yet</Text>
              <Text style={styles.emptyHint}>Start a new message to connect with friends</Text>
            </View>
          ) : (
            filteredRooms.map(room => {
              const friend = FRIENDS.find(f => room.participantIds.includes(f.id));
              const isUnread = room.unread > 0;
              return (
                <TouchableOpacity
                  key={room.id}
                  style={[styles.chatRow, isUnread && styles.chatRowUnread]}
                  onPress={() => (navigation as any).navigate('ChatRoom', { roomId: room.id })}
                  activeOpacity={0.75}>
                  <View style={styles.avatarWrap}>
                    {room.type === 'direct' && friend ? (
                      <Avatar name={friend.displayName} size={52} color={friend.avatarColor} status={friend.status} />
                    ) : room.type === 'club' ? (
                      <View style={styles.clubAvatar}>
                        <Text style={styles.clubAvatarEmoji}>🎮</Text>
                      </View>
                    ) : (
                      <View style={styles.lobbyAvatar}>
                        <Text style={styles.clubAvatarEmoji}>🏠</Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.chatInfo}>
                    <View style={styles.chatInfoTop}>
                      <Text style={[styles.chatName, isUnread && styles.chatNameUnread]} numberOfLines={1}>
                        {room.name}
                      </Text>
                      <Text style={[styles.chatTime, isUnread && styles.chatTimeUnread]}>{room.lastTime}</Text>
                    </View>
                    <View style={styles.chatInfoBottom}>
                      <Text style={[styles.chatPreview, isUnread && styles.chatPreviewUnread]} numberOfLines={1}>
                        {room.lastMessage}
                      </Text>
                      {room.unread > 0 && (
                        <View style={styles.unreadCount}>
                          <Text style={styles.unreadCountText}>{room.unread}</Text>
                        </View>
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: Spacing.xl, gap: 12 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: FontSize.xxl, fontWeight: FontWeight.bold, color: Colors.fg1, letterSpacing: -0.5 },
  unreadBadge: { fontSize: FontSize.md, color: Colors.orb },
  composeBtn: {
    width: 40,
    height: 40,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.bgSurface,
    borderRadius: Radius.lg,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  searchInput: { flex: 1, fontSize: FontSize.md, color: Colors.fg1 },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSubtle,
  },
  tab: { flex: 1, alignItems: 'center', paddingBottom: 10, position: 'relative' },
  tabActive: {},
  tabText: { fontSize: FontSize.md, fontWeight: FontWeight.medium, color: Colors.fg3 },
  tabTextActive: { color: Colors.fg1, fontWeight: FontWeight.bold },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    left: '20%',
    right: '20%',
    height: 2,
    backgroundColor: Colors.orb,
    borderRadius: 1,
  },
  chatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderSubtle,
  },
  chatRowUnread: {},
  avatarWrap: {},
  clubAvatar: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: Colors.catParty + '20',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.catParty + '40',
  },
  lobbyAvatar: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: Colors.orb + '15',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.orb + '40',
  },
  clubAvatarEmoji: { fontSize: 24 },
  chatInfo: { flex: 1, gap: 4 },
  chatInfoTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  chatName: { fontSize: FontSize.md, color: Colors.fg2, fontWeight: FontWeight.medium, flex: 1 },
  chatNameUnread: { color: Colors.fg1, fontWeight: FontWeight.bold },
  chatTime: { fontSize: FontSize.xs, color: Colors.fg3 },
  chatTimeUnread: { color: Colors.orb },
  chatInfoBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  chatPreview: { fontSize: FontSize.sm, color: Colors.fg3, flex: 1 },
  chatPreviewUnread: { color: Colors.fg2 },
  unreadCount: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.orb,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  unreadCountText: { fontSize: 11, fontWeight: FontWeight.bold, color: Colors.bgVoid },
  empty: { alignItems: 'center', paddingTop: 60, gap: 10 },
  emptyEmoji: { fontSize: 40 },
  emptyText: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.fg1 },
  emptyHint: { fontSize: FontSize.sm, color: Colors.fg2, textAlign: 'center' },
});
