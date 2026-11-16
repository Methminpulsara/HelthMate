import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { HealthRecord } from './src/data/HelthRecordModel';
import { setupDatabase } from './src/data/HealthDatabase';
import { fetchRecordsService, removeRecordService } from './src/services/HelthService';
import { DARK_COLORS, LIGHT_COLORS } from './src/ui/AppColors';
import DashboardScreen from './src/ui/DashboardScreen';
import RecordListScreen from './src/ui/RecordListScreen';
import RecordFormScreen from './src/ui/RecordFormScreen';

type ActiveTab = 'dashboard' | 'records' | 'form';

function HealthMateMain() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [records, setRecords] = useState<HealthRecord[]>([]);
  const [editingRecord, setEditingRecord] = useState<HealthRecord | null>(null);

  const colors = darkMode ? DARK_COLORS : LIGHT_COLORS;

  async function loadRecords() {
    const list = await fetchRecordsService();
    setRecords(list);
  }

  useEffect(() => {
    async function init() {
      await setupDatabase();
      await loadRecords();
    }
    init();
  }, []);

  async function handleDelete(id: number) {
    await removeRecordService(id);
    await loadRecords();
  }

  function handleStartEdit(item: HealthRecord) {
    setEditingRecord(item);
    setActiveTab('form');
  }

  function handleToggleTheme() {
    setDarkMode((prev) => !prev);
  }

  function openNewRecordForm() {
    setEditingRecord(null);
    setActiveTab('form');
  }

  function goToDashboard() {
    setActiveTab('dashboard');
  }

  function goToRecords() {
    setActiveTab('records');
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.card }]} edges={['top', 'bottom']}>
      <StatusBar style={darkMode ? 'light' : 'dark'} />

      {/* Top Header with Light/Dark Theme Switch */}
      <View
        style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}
      >
        <View>
          <Text style={[styles.appTitle, { color: colors.text }]}>HealthMate</Text>
          <Text style={[styles.appSub, { color: colors.subtext }]}>Personal Health Tracker</Text>
        </View>
        <TouchableOpacity
          style={[
            styles.themeBtn,
            { borderColor: colors.border, backgroundColor: colors.inputBg },
          ]}
          onPress={handleToggleTheme}
        >
          <Ionicons
            name={darkMode ? 'sunny-outline' : 'moon-outline'}
            size={18}
            color={colors.text}
          />
          <Text style={[styles.themeText, { color: colors.text }]}>
            {darkMode ? 'Light' : 'Dark'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Main Screen Content */}
      {activeTab === 'dashboard' && (
        <DashboardScreen
          records={records}
          colors={colors}
          onGoAdd={openNewRecordForm}
          onGoList={goToRecords}
        />
      )}

      {activeTab === 'records' && (
        <RecordListScreen
          records={records}
          colors={colors}
          onEdit={handleStartEdit}
          onDelete={handleDelete}
        />
      )}

      {activeTab === 'form' && (
        <RecordFormScreen
          colors={colors}
          editingRecord={editingRecord}
          onSaved={async () => {
            await loadRecords();
            setEditingRecord(null);
            goToDashboard();
          }}
          onCancel={() => {
            setEditingRecord(null);
            goToRecords();
          }}
        />
      )}

      {/* Simple Bottom Navigation */}
      <View style={[styles.nav, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <TouchableOpacity style={styles.navItem} onPress={goToDashboard}>
          <Ionicons
            name="home-outline"
            size={20}
            color={activeTab === 'dashboard' ? colors.primary : colors.subtext}
          />
          <Text
            style={[
              styles.navText,
              { color: activeTab === 'dashboard' ? colors.primary : colors.subtext },
            ]}
          >
            Dashboard
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={goToRecords}>
          <Ionicons
            name="list-outline"
            size={20}
            color={activeTab === 'records' ? colors.primary : colors.subtext}
          />
          <Text
            style={[
              styles.navText,
              { color: activeTab === 'records' ? colors.primary : colors.subtext },
            ]}
          >
            Records
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={openNewRecordForm}>
          <Ionicons
            name="add-circle-outline"
            size={20}
            color={activeTab === 'form' ? colors.primary : colors.subtext}
          />
          <Text
            style={[
              styles.navText,
              { color: activeTab === 'form' ? colors.primary : colors.subtext },
            ]}
          >
            {editingRecord ? 'Edit' : 'Add'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <HealthMateMain />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  appTitle: {
    fontSize: 19,
    fontWeight: 'bold',
  },
  appSub: {
    fontSize: 12,
  },
  themeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  themeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  nav: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingVertical: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  navText: {
    fontSize: 11,
    fontWeight: '600',
  },
});