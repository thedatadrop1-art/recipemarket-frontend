import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator, TextInput, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';
import { theme } from '../services/theme';

const API_URL = 'http://localhost:3000';

const CUISINE_DATA = {
  'Italian':    { emoji: '🍝', bg: '#FFF3E8' },
  'Japanese':   { emoji: '🍱', bg: '#E8F4FF' },
  'Mexican':    { emoji: '🌮', bg: '#FFF8E8' },
  'Soul Food':  { emoji: '🍗', bg: '#FFF0E8' },
  'Cajun':      { emoji: '🦞', bg: '#FFE8E8' },
  'Indian':     { emoji: '🍛', bg: '#FFF3E0' },
  'Chinese':    { emoji: '🥡', bg: '#FFE8F4' },
  'Caribbean':  { emoji: '🍲', bg: '#E8FFF0' },
  'Baking':     { emoji: '🍰', bg: '#F8E8FF' },
  'American':   { emoji: '🍔', bg: '#E8F8FF' },
  'French':     { emoji: '🥐', bg: '#FFFBE8' },
  'Greek':      { emoji: '🥗', bg: '#E8FFE8' },
  'Korean':     { emoji: '🥩', bg: '#FFE8F0' },
  'Thai':       { emoji: '🍜', bg: '#E8FFF8' },
  'Moroccan':   { emoji: '🥘', bg: '#FFF0E0' },
  'Vietnamese': { emoji: '🍜', bg: '#E0FFF8' },
};

const getCuisineData = (cuisine) => {
  return CUISINE_DATA[cuisine] || { emoji: '🍽️', bg: '#FFF5F0' };
};

export default function BrowseScreen({ navigation }) {
  const [recipes, setRecipes] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Quick', 'Comfort', 'Spicy', 'Baking'];

  useEffect(() => {
    fetch(`${API_URL}/api/recipes`)
      .then(res => res.json())
      .then(data => {
        setRecipes(data.recipes);
        setFiltered(data.recipes);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    let results = recipes;
    if (search.trim()) {
      const q = search.toLowerCase();
      results = results.filter(r =>
        r.title.toLowerCase().includes(q) ||
        r.cuisine?.toLowerCase().includes(q) ||
        r.author_name?.toLowerCase().includes(q) ||
        r.tags?.some(t => t.toLowerCase().includes(q))
      );
    }
    if (activeFilter !== 'All') {
      results = results.filter(r =>
        r.tags?.some(t => t.toLowerCase().includes(activeFilter.toLowerCase()))
      );
    }
    setFiltered(results);
  }, [search, activeFilter, recipes]);

  if (loading) return (
    <View style={styles.center}>
      <Text style={styles.loadingEmoji}>🍽️</Text>
      <ActivityIndicator size="large" color={theme.colors.primary} style={{ marginTop: 16 }} />
      <Text style={styles.loadingText}>Gathering recipes...</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.heroSection}>
        <Text style={styles.heroTitle}>Discover & Cook</Text>
        <Text style={styles.heroSub}>Free recipes from chefs around the world</Text>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search recipes, cuisines, chefs..."
            placeholderTextColor="rgba(255,255,255,0.7)"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Text style={styles.clearBtn}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.filterWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {filters.map(f => (
            <TouchableOpacity
              key={f}
              style={[styles.filterBtn, activeFilter === f && styles.filterBtnActive]}
              onPress={() => setActiveFilter(f)}
            >
              <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {search.length > 0 && (
        <Text style={styles.resultsText}>
          {filtered.length} result{filtered.length !== 1 ? 's' : ''} for "{search}"
        </Text>
      )}

      {filtered.length === 0 ? (
        <View style={styles.center}>
          <Text style={{ fontSize: 48, marginBottom: 12 }}>🔍</Text>
          <Text style={styles.emptyTitle}>No recipes found</Text>
          <Text style={styles.emptySub}>Try a different search term</Text>
          <TouchableOpacity
            style={styles.clearSearchBtn}
            onPress={() => { setSearch(''); setActiveFilter('All'); }}
          >
            <Text style={styles.clearSearchText}>Clear search</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => {
            const cuisineData = getCuisineData(item.cuisine);
            return (
              <TouchableOpacity
                style={styles.card}
                onPress={() => navigation.navigate('RecipeDetail', {
                  recipeId: item.id,
                  recipeTitle: item.title
                })}
                activeOpacity={0.88}
              >
                <View style={[styles.cardImage, { backgroundColor: cuisineData.bg }]}>
                  <Text style={styles.cardEmoji}>{cuisineData.emoji}</Text>
                  <View style={styles.freePill}>
                    <Text style={styles.freePillText}>FREE</Text>
                  </View>
                  {item.cook_time && (
                    <View style={styles.timePill}>
                      <Text style={styles.timePillText}>⏱ {item.cook_time}</Text>
                    </View>
                  )}
                </View>
                <View style={styles.cardBody}>
                  {item.cuisine && (
                    <Text style={styles.cardCuisine}>{item.cuisine}</Text>
                  )}
                  <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
                  <Text style={styles.cardChef} numberOfLines={1}>by {item.author_name}</Text>
                  <View style={styles.cardFooter}>
                    <View style={styles.ratingRow}>
                      <Text style={styles.ratingStar}>★</Text>
                      <Text style={styles.ratingText}>
                        {Number(item.avg_rating) > 0
                          ? Number(item.avg_rating).toFixed(1)
                          : 'New'}
                      </Text>
                    </View>
                    <Text style={styles.viewBtn}>View →</Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF7F4' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  loadingEmoji: { fontSize: 52 },
  loadingText: { marginTop: 12, color: '#9E8878', fontSize: 15 },
  heroSection: {
    backgroundColor: '#C8502A',
    paddingTop: 24,
    paddingBottom: 28,
    paddingHorizontal: 16,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  heroSub: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 50,
    paddingHorizontal: 16,
    paddingVertical: 11,
    gap: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  searchIcon: { fontSize: 15 },
  searchInput: { flex: 1, fontSize: 14, color: '#fff' },
  clearBtn: { fontSize: 14, color: 'rgba(255,255,255,0.7)', padding: 4 },
  filterWrapper: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#EDE8E4',
  },
  filterRow: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  filterBtn: {
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 50,
    backgroundColor: '#F2EDE8',
    borderWidth: 1,
    borderColor: '#DDD5CC',
  },
  filterBtnActive: {
    backgroundColor: '#C8502A',
    borderColor: '#C8502A',
  },
  filterText: { fontSize: 13, color: '#6B5744', fontWeight: '500' },
  filterTextActive: { color: '#fff', fontWeight: '600' },
  resultsText: {
    fontSize: 12,
    color: '#9E8878',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 2,
  },
  list: { padding: 12, paddingTop: 12 },
  row: { justifyContent: 'space-between', marginBottom: 14 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    width: '48.5%',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EDE8E4',
    shadowColor: '#3D2314',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardImage: {
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  cardEmoji: { fontSize: 48 },
  freePill: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#5A8A3C',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 50,
  },
  freePillText: {
    fontSize: 9,
    color: '#fff',
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  timePill: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: 'rgba(0,0,0,0.15)',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 50,
  },
  timePillText: { fontSize: 10, color: '#fff', fontWeight: '500' },
  cardBody: { padding: 12 },
  cardCuisine: {
    fontSize: 10,
    color: '#C8502A',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1C1008',
    marginBottom: 3,
    lineHeight: 19,
  },
  cardChef: {
    fontSize: 11,
    color: '#9E8878',
    marginBottom: 10,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingStar: { fontSize: 13, color: '#C9A84C' },
  ratingText: { fontSize: 12, color: '#6B5744', fontWeight: '600' },
  viewBtn: { fontSize: 12, color: '#C8502A', fontWeight: '600' },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#1C1008', marginBottom: 6 },
  emptySub: { fontSize: 14, color: '#9E8878', marginBottom: 20 },
  clearSearchBtn: {
    backgroundColor: '#C8502A',
    paddingHorizontal: 24,
    paddingVertical: 11,
    borderRadius: 50,
  },
  clearSearchText: { color: '#fff', fontSize: 14, fontWeight: '600' },
});