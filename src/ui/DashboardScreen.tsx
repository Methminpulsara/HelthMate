import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppThemeColors } from './AppColors';
import StatBox from './StatBox';
import {
  getGoalPercent,
  getTodaySummary,
  STEPS_GOAL,
  WATER_GOAL_ML,
} from '../business/HealthService';
import { HealthRecord } from '../data/HealthRecordModel';

interface DashboardScreenProps {
  records: HealthRecord[];
  colors: AppThemeColors;
  onGoAdd: () => void;
  onGoList: () => void;
}

export default function DashboardScreen({
  records,
  colors,
  onGoAdd,
  onGoList,
}: DashboardScreenProps) {
  const todaySummary = getTodaySummary(records);
  const stepsPct = getGoalPercent(todaySummary.steps, STEPS_GOAL);
  const waterPct = getGoalPercent(todaySummary.water, WATER_GOAL_ML);

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.bg }]}
      contentContainerStyle={styles.pad}
    >
      <View style={[styles.banner, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.label, { color: colors.primary }]}>TODAY'S SUMMARY</Text>
        <Text style={[styles.dateTitle, { color: colors.text }]}>Today – {todaySummary.today}</Text>
        <Text style={[styles.sub, { color: colors.subtext }]}>
          Quick view of your daily health activities.
        </Text>
      </View>

      <StatBox
        title="Steps Walked"
        valueText={`${todaySummary.steps.toLocaleString()} steps`}
        icon="footsteps"
        accent={colors.steps}
        colors={colors}
        goalText={`Daily goal: ${STEPS_GOAL.toLocaleString()} steps`}
        goalPercent={stepsPct}
      />

      <StatBox
        title="Calories Burned"
        valueText={`${todaySummary.calories.toLocaleString()} kcal`}
        icon="flame"
        accent={colors.calories}
        colors={colors}
      />

      <StatBox
        title="Water Intake"
        valueText={`${todaySummary.water.toLocaleString()} ml`}
        icon="water"
        accent={colors.water}
        colors={colors}
        goalText={`Daily goal: ${WATER_GOAL_ML.toLocaleString()} ml`}
        goalPercent={waterPct}
      />

      <TouchableOpacity
        style={[styles.mainBtn, { backgroundColor: colors.primary }]}
        onPress={onGoAdd}
      >
        <Ionicons name="add-circle-outline" size={20} color={colors.primaryText} />
        <Text style={[styles.mainBtnText, { color: colors.primaryText }]}>Add Health Record</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.secBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
        onPress={onGoList}
      >
        <Ionicons name="list-outline" size={20} color={colors.text} />
        <Text style={[styles.secBtnText, { color: colors.text }]}>View All Records</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  pad: {
    padding: 16,
    paddingBottom: 28,
  },
  banner: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  dateTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
  },
  sub: {
    fontSize: 13,
    marginTop: 4,
  },
  mainBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 13,
    borderRadius: 10,
    marginTop: 6,
  },
  mainBtnText: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  secBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 13,
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 10,
  },
  secBtnText: {
    fontSize: 15,
    fontWeight: '600',
  },
});