import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppThemeColors } from './AppColors';

interface StatBoxProps {
  title: string;
  valueText: string;
  icon: keyof typeof Ionicons.glyphMap;
  accent: string;
  colors: AppThemeColors;
  goalText?: string;
  goalPercent?: number;
}

export default function StatBox({
  title,
  valueText,
  icon,
  accent,
  colors,
  goalText,
  goalPercent,
}: StatBoxProps) {
  return (
    <View style={[styles.box, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.row}>
        <Ionicons name={icon} size={22} color={accent} />
        <View style={styles.textWrap}>
          <Text style={[styles.title, { color: colors.subtext }]}>{title}</Text>
          <Text style={[styles.value, { color: colors.text }]}>{valueText}</Text>
        </View>
      </View>

      {goalText !== undefined && goalPercent !== undefined ? (
        <View style={styles.goalWrap}>
          <View style={[styles.barBg, { backgroundColor: colors.border }]}>
            <View
              style={[
                styles.barFill,
                { width: `${goalPercent}%`, backgroundColor: accent },
              ]}
            />
          </View>
          <Text style={[styles.goalText, { color: colors.subtext }]}>
            {goalText} ({goalPercent}%)
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontSize: 13,
  },
  value: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 2,
  },
  goalWrap: {
    marginTop: 10,
  },
  barBg: {
    height: 7,
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: {
    height: 7,
    borderRadius: 4,
  },
  goalText: {
    fontSize: 12,
    marginTop: 4,
  },
});