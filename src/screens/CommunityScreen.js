import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';

const API_URL = 'https://recipemarket-production.up.railway.app';
const CATEGORY_COLORS = {
  tip: { bg: '#EAF3DE', text: '#3B6D11' },
  idea: { bg: '#EEEDFE', text: '#534AB7' },
  help: { bg: '#FAEEDA', text: '#854F0B' },
};

export default function CommunityScreen() {
  const [threads, setThreads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const url = filter === 'all'
      ? `${API_URL}/api/community/threads`
      : `${API_URL}/api/community/threads?category=${filter}`;
    fetch(url)
      .then(res => res.json())
      .then(data => { setThreads(data.threads); setLoading(false); })
      .catch(() => setLoading(false));
  }, [filter]);

  return (
    <View style={styles.container}>
      <View style={styles.filters}>
        {['all', 'tip', 'idea', 'help'].map(cat => (
          <TouchableOpacity
            key={cat}
            style={[styles.filter, filter === cat && styles.filterActive]}
            onPress={() => { setLoading(true); setFilter(cat); }}
          >
            <Text style={[styles.filterText, filter === cat && styles.filterTextActive]}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#D85A30" />
        </View>
      ) : threads.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyText}>💬</Text>
          <Text style={styles.emptyTitle}>No threads yet!</Text>
          <Text style={styles.emptySub}>Start a conversation</Text>
        </View>
      ) : (
        <FlatList
          data={threads}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card}>
              <View style={styles.cardTop}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{item.author_name?.[0] || '?'}</Text>
                </View>
                <View style={styles.meta}>
                  <Text style={styles.author}>{item.author_name}</Text>
                  <View style={[styles.badge, { backgroundColor: CATEGORY_COLORS[item.category]?.bg || '#eee' }]}>
                    <Text style={[styles.badgeText, { color: CATEGORY_COLORS[item.category]?.text || '#333' }]}>
                      {item.category}
                    </Text>
                  </View>
                </View>
              </View>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.body} numberOfLines={2}>{item.body}</Text>
              <View style={styles.cardBottom}>
                <Text style={styles.stat}>❤️ {item.like_count}</Text>
                <Text style={styles.stat}>💬 {item.reply_count}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  filters: { flexDirection: 'row', padding: 12, gap: 8 },
  filter: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20, backgroundColor: '#fff', borderWidth: 0.5, borderColor: '#ddd' },
  filterActive: { backgroundColor: '#FAECE7', borderColor: '#F5C4B3' },
  filterText: { fontSize: 13, color: '#888' },
  filterTextActive: { color: '#993C1D' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  list: { padding: 12 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 0.5, borderColor: '#eee' },
  cardTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#FAECE7', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  avatarText: { fontSize: 14, fontWeight: '500', color: '#993C1D' },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  author: { fontSize: 13, fontWeight: '500', color: '#222' },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  badgeText: { fontSize: 11 },
  title: { fontSize: 15, fontWeight: '500', color: '#222', marginBottom: 6 },
  body: { fontSize: 13, color: '#888', lineHeight: 20, marginBottom: 10 },
  cardBottom: { flexDirection: 'row', gap: 16 },
  stat: { fontSize: 12, color: '#888' },
  emptyText: { fontSize: 48, marginBottom: 10 },
  emptyTitle: { fontSize: 18, fontWeight: '500', color: '#222', marginBottom: 6 },
  emptySub: { fontSize: 14, color: '#888' },
});