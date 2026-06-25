import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { fetchShops } from '../../src/api';
import ShopCard from '../../src/components/ShopCard';
import { Colors, Spacing, Typography } from '../../src/constants/theme';

const MOCK_ADDRESS = '14B Prestige Lakeside, Whitefield';

export default function HomeScreen() {
  const router = useRouter();
  const [shops, setShops] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShops().then(({ data }) => {
      setShops(data ?? []);
      setFiltered(data ?? []);
      setLoading(false);
    });
  }, []);

  const onSearch = useCallback(
    (text) => {
      setQuery(text);
      if (!text.trim()) {
        setFiltered(shops);
        return;
      }
      const q = text.toLowerCase();
      setFiltered(
        shops.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.tags.some((t) => t.toLowerCase().includes(q))
        )
      );
    },
    [shops]
  );

  const ListHeader = () => (
    <View>
      {/* Address bar */}
      <View style={styles.addressRow}>
        <Ionicons name="location-sharp" size={16} color={Colors.ink} />
        <Text style={styles.addressText} numberOfLines={1}>
          {MOCK_ADDRESS}
        </Text>
        <Ionicons name="chevron-down" size={14} color={Colors.muted} />
      </View>

      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Laundry & dry cleaning,{'\n'}picked up at your door.</Text>
        <Text style={styles.heroSub}>We pick up, they clean, we deliver.</Text>
      </View>

      {/* Search */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={16} color={Colors.faint} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search shops or services…"
          placeholderTextColor={Colors.faint}
          value={query}
          onChangeText={onSearch}
          returnKeyType="search"
          accessibilityLabel="Search shops"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => onSearch('')} accessibilityLabel="Clear search">
            <Ionicons name="close-circle" size={16} color={Colors.faint} />
          </TouchableOpacity>
        )}
      </View>

      {/* Section label */}
      <Text style={styles.sectionLabel}>
        {query ? `Results for "${query}"` : 'NEARBY SHOPS'}
      </Text>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="small" color={Colors.ink} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ShopCard
            shop={item}
            onPress={() => router.push(`/shop/${item.id}`)}
          />
        )}
        ListHeaderComponent={<ListHeader />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="storefront-outline" size={40} color={Colors.faint} />
            <Text style={styles.emptyTitle}>No shops found</Text>
            <Text style={styles.emptyBody}>Try a different search term.</Text>
          </View>
        }
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.paper,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.paper,
  },
  list: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100,
  },
  // Address bar
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  addressText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: Colors.ink,
  },
  // Hero
  hero: {
    paddingVertical: Spacing.xl,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.ink,
    letterSpacing: -0.5,
    lineHeight: 36,
    marginBottom: Spacing.sm,
  },
  heroSub: {
    fontSize: 15,
    color: Colors.muted,
  },
  // Search
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.line,
    paddingHorizontal: Spacing.md,
    height: 44,
    marginBottom: Spacing.xl,
  },
  searchIcon: {
    marginRight: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: Colors.ink,
    height: '100%',
  },
  // Section
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.muted,
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
  },
  // Empty
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
    gap: Spacing.sm,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.ink,
  },
  emptyBody: {
    fontSize: 14,
    color: Colors.muted,
  },
});
