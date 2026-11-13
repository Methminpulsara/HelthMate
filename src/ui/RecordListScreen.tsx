import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppThemeColors } from './AppColors';
import { HealthRecord } from '../data/HealthRecordModel';
import { filterRecordsByDate } from '../business/HealthService';

interface RecordListScreenProps {
  records: HealthRecord[];
  colors: AppThemeColors;
  onEdit: (item: HealthRecord) => void;
  onDelete: (id: number) => Promise<void>;
}

export default function RecordListScreen({
  records,
  colors,
  onEdit,
  onDelete,
}: RecordListScreenProps) {
  const [searchText, setSearchText] = useState('');
  const filtered = filterRecordsByDate(records, searchText);

  function confirmDelete(item: HealthRecord) {
    Alert.alert(
      'Delete Record',
      `Delete health record for ${item.date}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await onDelete(item.id);
          },
        },
      ]
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.bg }]}>
      <View style={styles.searchWrap}>
        <View
          style={[styles.searchBox, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <Ionicons name="search" size={18} color={colors.subtext} />
          <TextInput
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Filter by date (e.g. 2026-08-18 or 2026-08)"
            placeholderTextColor={colors.subtext}
            style={[styles.searchInput, { color: colors.text }]}
          />
          {searchText.length > 0 ? (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Ionicons name="close-circle" size={18} color={colors.subtext} />
            </TouchableOpacity>
          ) : null}
        </View>
        <Text style={[styles.countText, { color: colors.subtext }]}>
          {filtered.length} record(s) found
        </Text>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listPad}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.cardTop}>
              <View style={styles.dateRow}>
                <Ionicons name="calendar" size={16} color={colors.primary} />
                <Text style={[styles.dateText, { color: colors.text }]}>{item.date}</Text>
              </View>
              <View style={styles.btnGroup}>
                <TouchableOpacity
                  style={[styles.iconBtn, { borderColor: colors.border }]}
                  onPress={() => onEdit(item)}
                >
                  <Ionicons name="create-outline" size={18} color={colors.primary} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.iconBtn, { borderColor: colors.border }]}
                  onPress={() => confirmDelete(item)}
                >
                  <Ionicons name="trash-outline" size={18} color={colors.danger} />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Ionicons name="footsteps" size={16} color={colors.steps} />
                <Text style={[styles.statText, { color: colors.text }]}>
                  {item.steps.toLocaleString()} steps
                </Text>
              </View>
              <View style={styles.statItem}>
                <Ionicons name="flame" size={16} color={colors.calories} />
                <Text style={[styles.statText, { color: colors.text }]}>
                  {item.calories.toLocaleString()} kcal
                </Text>
              </View>
              <View style={styles.statItem}>
                <Ionicons name="water" size={16} color={colors.water} />
                <Text style={[styles.statText, { color: colors.text }]}>
                  {item.water.toLocaleString()} ml
                </Text>
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View
            style={[styles.emptyCard, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Text style={[styles.emptyText, { color: colors.subtext }]}>
              No health records match your search.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  searchWrap: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 6,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  countText: {
    fontSize: 12,
    marginTop: 6,
  },
  listPad: {
    padding: 16,
    paddingTop: 8,
    paddingBottom: 28,
  },
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dateText: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  btnGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  iconBtn: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 6,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 13,
    fontWeight: '600',
  },
  emptyCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginTop: 12,
  },
  emptyText: {
    fontSize: 14,
  },
});