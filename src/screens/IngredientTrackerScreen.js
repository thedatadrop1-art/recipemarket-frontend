import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, ActivityIndicator } from 'react-native';
import { useState } from 'react';

const QUICK_ADD = [
  'Garlic', 'Onion', 'Butter', 'Olive oil', 'Salt', 'Black pepper',
  'Chicken broth', 'Heavy cream', 'Flour', 'Eggs', 'Tomatoes', 'Lemon',
];

const NEARBY_STORES = [
  { id: 1, name: 'Walmart', emoji: '🛒', dist: '0.4 mi', hours: 'Open 24hrs', color: '#0071CE', bg: '#E8F4FF' },
  { id: 2, name: 'Kroger', emoji: '🏪', dist: '0.9 mi', hours: 'Open until 11pm', color: '#C8502A', bg: '#FFF3E8' },
  { id: 3, name: 'Whole Foods', emoji: '🌿', dist: '1.3 mi', hours: 'Open until 10pm', color: '#5A8A3C', bg: '#E8F2E0' },
  { id: 4, name: 'ALDI', emoji: '🏬', dist: '1.7 mi', hours: 'Open until 9pm', color: '#534AB7', bg: '#EEEDFE' },
  { id: 5, name: 'Publix', emoji: '🧺', dist: '2.1 mi', hours: 'Open until 10pm', color: '#854F0B', bg: '#FAEEDA' },
];

function getAvailability(store, ingredient) {
  const seed = (store + ingredient).split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const r = seed % 10;
  if (r < 6) return 'in_stock';
  if (r < 8) return 'low';
  return 'out';
}

function getStoreScore(storeId, ingredients) {
  return ingredients.reduce((score, ing) => {
    const avail = getAvailability(storeId, ing);
    if (avail === 'in_stock') return score + 2;
    if (avail === 'low') return score + 1;
    return score;
  }, 0);
}

export default function IngredientTrackerScreen() {
  const [items, setItems] = useState([]);
  const [checked, setChecked] = useState({});
  const [input, setInput] = useState('');
  const [searching, setSearching] = useState(false);
  const [storeResults, setStoreResults] = useState(null);
  const [selectedStore, setSelectedStore] = useState(null);

  const addItem = (name) => {
    const val = name || input.trim();
    if (!val || items.includes(val)) return;
    setItems(prev => [...prev, val]);
    setInput('');
    setStoreResults(null);
  };

  const removeItem = (item) => {
    setItems(prev => prev.filter(i => i !== item));
    setChecked(prev => { const c = {...prev}; delete c[item]; return c; });
  };

  const toggleCheck = (item) => {
    setChecked(prev => ({ ...prev, [item]: !prev[item] }));
  };

  const findStores = () => {
    if (items.length === 0) return;
    setSearching(true);
    setSelectedStore(null);
    setTimeout(() => {
      const sorted = [...NEARBY_STORES].sort((a, b) =>
        getStoreScore(b.name, items) - getStoreScore(a.name, items)
      );
      setStoreResults(sorted);
      setSearching(false);
    }, 2000);
  };

  const checkedCount = Object.values(checked).filter(Boolean).length;
  const progress = items.length > 0 ? (checkedCount / items.length) * 100 : 0;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <Text style={styles.heroEmoji}>🛒</Text>
        <Text style={styles.heroTitle}>Ingredient Tracker</Text>
        <Text style={styles.heroSub}>Build your list · Find it locally</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Add ingredients</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="e.g. San Marzano tomatoes"
            placeholderTextColor="#9E8878"
            value={input}
            onChangeText={setInput}
            onSubmitEditing={() => addItem()}
          />
          <TouchableOpacity
            style={[styles.addBtn, !input.trim() && styles.addBtnDisabled]}
            onPress={() => addItem()}
            disabled={!input.trim()}
          >
            <Text style={styles.addBtnText}>+</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.quickLabel}>Quick add:</Text>
        <View style={styles.quickRow}>
          {QUICK_ADD.map(q => (
            <TouchableOpacity
              key={q}
              style={[styles.quickBtn, items.includes(q) && styles.quickBtnAdded]}
              onPress={() => addItem(q)}
            >
              <Text style={[styles.quickBtnText, items.includes(q) && styles.quickBtnTextAdded]}>
                {items.includes(q) ? '✓ ' : ''}{q}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {items.length > 0 && (
        <View style={styles.section}>
          <View style={styles.listHeader}>
            <Text style={styles.sectionTitle}>My list ({items.length})</Text>
            <TouchableOpacity onPress={() => { setItems([]); setChecked({}); setStoreResults(null); }}>
              <Text style={styles.clearAll}>Clear all</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>{checkedCount} of {items.length} checked off</Text>

          {items.map((item, i) => (
            <View key={i} style={styles.itemRow}>
              <TouchableOpacity
                style={[styles.checkbox, checked[item] && styles.checkboxChecked]}
                onPress={() => toggleCheck(item)}
              >
                {checked[item] && <Text style={styles.checkmark}>✓</Text>}
              </TouchableOpacity>
              <Text style={[styles.itemText, checked[item] && styles.itemTextChecked]}>
                {item}
              </Text>
              <TouchableOpacity onPress={() => removeItem(item)}>
                <Text style={styles.removeBtn}>✕</Text>
              </TouchableOpacity>
            </View>
          ))}

          <TouchableOpacity
            style={[styles.findBtn, searching && styles.findBtnDisabled]}
            onPress={findStores}
            disabled={searching}
            activeOpacity={0.85}
          >
            {searching ? (
              <View style={styles.findBtnInner}>
                <ActivityIndicator color="#fff" size="small" />
                <Text style={styles.findBtnText}>Searching nearby stores...</Text>
              </View>
            ) : (
              <View style={styles.findBtnInner}>
                <Text style={styles.findBtnEmoji}>📍</Text>
                <Text style={styles.findBtnText}>Find at local stores</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      )}

      {storeResults && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nearby stores</Text>
          <Text style={styles.locationText}>📍 Jonesboro, LA · Sorted by availability</Text>

          {storeResults.map((store, i) => {
            const inStock = items.filter(ing => getAvailability(store.name, ing) === 'in_stock').length;
            const low = items.filter(ing => getAvailability(store.name, ing) === 'low').length;
            const out = items.filter(ing => getAvailability(store.name, ing) === 'out').length;
            const coverage = Math.round(((inStock + low * 0.5) / items.length) * 100);
            const isBest = i === 0;

            return (
              <TouchableOpacity
                key={store.id}
                style={[styles.storeCard, isBest && styles.storeCardBest, selectedStore === store.id && styles.storeCardSelected]}
                onPress={() => setSelectedStore(selectedStore === store.id ? null : store.id)}
                activeOpacity={0.85}
              >
                <View style={styles.storeTop}>
                  <View style={[styles.storeIconBg, { backgroundColor: store.bg }]}>
                    <Text style={styles.storeIcon}>{store.emoji}</Text>
                  </View>
                  <View style={styles.storeInfo}>
                    <View style={styles.storeNameRow}>
                      <Text style={styles.storeName}>{store.name}</Text>
                      {isBest && (
                        <View style={styles.bestBadge}>
                          <Text style={styles.bestBadgeText}>Best match</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.storeMeta}>{store.dist} · {store.hours}</Text>
                  </View>
                  <View style={styles.coverageBox}>
                    <Text style={[styles.coveragePct, { color: coverage >= 80 ? '#5A8A3C' : coverage >= 50 ? '#C9A84C' : '#C0392B' }]}>
                      {coverage}%
                    </Text>
                    <Text style={styles.coverageLabel}>available</Text>
                  </View>
                </View>

                <View style={styles.storeProgressBar}>
                  <View style={[styles.storeProgressFill, {
                    width: `${coverage}%`,
                    backgroundColor: coverage >= 80 ? '#5A8A3C' : coverage >= 50 ? '#C9A84C' : '#C0392B'
                  }]} />
                </View>

                <View style={styles.storeStats}>
                  <Text style={styles.statIn}>✅ {inStock} in stock</Text>
                  {low > 0 && <Text style={styles.statLow}>⚠️ {low} low stock</Text>}
                  {out > 0 && <Text style={styles.statOut}>❌ {out} unavailable</Text>}
                </View>

                {selectedStore === store.id && (
                  <View style={styles.ingredientDetail}>
                    <Text style={styles.ingredientDetailTitle}>Ingredient breakdown:</Text>
                    {items.map((ing, j) => {
                      const avail = getAvailability(store.name, ing);
                      const color = avail === 'in_stock' ? '#5A8A3C' : avail === 'low' ? '#C9A84C' : '#C0392B';
                      const label = avail === 'in_stock' ? 'In stock' : avail === 'low' ? 'Low stock' : 'Unavailable';
                      return (
                        <View key={j} style={styles.ingredientRow}>
                          <View style={[styles.availDot, { backgroundColor: color }]} />
                          <Text style={styles.ingredientName}>{ing}</Text>
                          <Text style={[styles.availLabel, { color }]}>{label}</Text>
                        </View>
                      );
                    })}
                    <View style={styles.storeActions}>
                      <TouchableOpacity style={styles.dirBtn}>
                        <Text style={styles.dirBtnText}>📍 Get directions</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.orderBtn}>
                        <Text style={styles.orderBtnText}>🛒 Order online</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF7F4' },
  hero: { backgroundColor: '#C8502A', paddingTop: 30, paddingBottom: 28, paddingHorizontal: 16, alignItems: 'center' },
  heroEmoji: { fontSize: 40, marginBottom: 8 },
  heroTitle: { fontSize: 24, fontWeight: '700', color: '#fff', marginBottom: 4 },
  heroSub: { fontSize: 14, color: 'rgba(255,255,255,0.8)' },
  section: { backgroundColor: '#fff', margin: 16, marginBottom: 0, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#EDE8E4' },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#1C1008', marginBottom: 12 },
  inputRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  input: { flex: 1, backgroundColor: '#F2EDE8', borderRadius: 12, padding: 12, fontSize: 14, color: '#1C1008', borderWidth: 1, borderColor: '#DDD5CC' },
  addBtn: { width: 46, height: 46, borderRadius: 12, backgroundColor: '#C8502A', alignItems: 'center', justifyContent: 'center' },
  addBtnDisabled: { backgroundColor: '#E8D5CC' },
  addBtnText: { fontSize: 24, color: '#fff', fontWeight: '300' },
  quickLabel: { fontSize: 12, color: '#9E8878', fontWeight: '600', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  quickRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  quickBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 50, backgroundColor: '#F2EDE8', borderWidth: 1, borderColor: '#DDD5CC' },
  quickBtnAdded: { backgroundColor: '#EAF3DE', borderColor: '#C0DD97' },
  quickBtnText: { fontSize: 12, color: '#6B5744' },
  quickBtnTextAdded: { color: '#5A8A3C', fontWeight: '600' },
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  clearAll: { fontSize: 13, color: '#C0392B' },
  progressBar: { height: 6, backgroundColor: '#F2EDE8', borderRadius: 3, overflow: 'hidden', marginBottom: 6 },
  progressFill: { height: '100%', backgroundColor: '#5A8A3C', borderRadius: 3 },
  progressText: { fontSize: 12, color: '#9E8878', marginBottom: 12 },
  itemRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F2EDE8', gap: 12 },
  checkbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: '#DDD5CC', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  checkboxChecked: { backgroundColor: '#C8502A', borderColor: '#C8502A' },
  checkmark: { fontSize: 13, color: '#fff', fontWeight: '700' },
  itemText: { flex: 1, fontSize: 14, color: '#1C1008' },
  itemTextChecked: { textDecorationLine: 'line-through', color: '#9E8878' },
  removeBtn: { fontSize: 14, color: '#DDD5CC', padding: 4 },
  findBtn: { backgroundColor: '#C8502A', borderRadius: 12, padding: 15, marginTop: 16, alignItems: 'center' },
  findBtnDisabled: { backgroundColor: '#E8724A' },
  findBtnInner: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  findBtnEmoji: { fontSize: 18 },
  findBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  locationText: { fontSize: 12, color: '#9E8878', marginBottom: 12 },
  storeCard: { borderWidth: 1, borderColor: '#EDE8E4', borderRadius: 14, padding: 14, marginBottom: 10, backgroundColor: '#fff' },
  storeCardBest: { borderColor: '#5A8A3C', borderWidth: 1.5 },
  storeCardSelected: { borderColor: '#C8502A' },
  storeTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  storeIconBg: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  storeIcon: { fontSize: 22 },
  storeInfo: { flex: 1 },
  storeNameRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 2 },
  storeName: { fontSize: 15, fontWeight: '700', color: '#1C1008' },
  bestBadge: { backgroundColor: '#EAF3DE', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 50 },
  bestBadgeText: { fontSize: 10, color: '#5A8A3C', fontWeight: '700' },
  storeMeta: { fontSize: 12, color: '#9E8878' },
  coverageBox: { alignItems: 'center' },
  coveragePct: { fontSize: 18, fontWeight: '700' },
  coverageLabel: { fontSize: 10, color: '#9E8878' },
  storeProgressBar: { height: 5, backgroundColor: '#F2EDE8', borderRadius: 3, overflow: 'hidden', marginBottom: 8 },
  storeProgressFill: { height: '100%', borderRadius: 3 },
  storeStats: { flexDirection: 'row', gap: 12 },
  statIn: { fontSize: 12, color: '#5A8A3C' },
  statLow: { fontSize: 12, color: '#C9A84C' },
  statOut: { fontSize: 12, color: '#C0392B' },
  ingredientDetail: { marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#F2EDE8' },
  ingredientDetailTitle: { fontSize: 12, fontWeight: '700', color: '#9E8878', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 10 },
  ingredientRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: '#F2EDE8', gap: 10 },
  availDot: { width: 8, height: 8, borderRadius: 4 },
  ingredientName: { flex: 1, fontSize: 13, color: '#1C1008' },
  availLabel: { fontSize: 12, fontWeight: '600' },
  storeActions: { flexDirection: 'row', gap: 10, marginTop: 12 },
  dirBtn: { flex: 1, backgroundColor: '#F2EDE8', borderRadius: 10, padding: 10, alignItems: 'center', borderWidth: 1, borderColor: '#DDD5CC' },
  dirBtnText: { fontSize: 13, color: '#6B5744', fontWeight: '500' },
  orderBtn: { flex: 1, backgroundColor: '#C8502A', borderRadius: 10, padding: 10, alignItems: 'center' },
  orderBtnText: { fontSize: 13, color: '#fff', fontWeight: '500' },
});