import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppThemeColors } from './AppColors';
import { HealthRecord } from '../data/HealthRecordModel';
import {
  addRecordService,
  editRecordService,
  getTodayDate,
  validateRecordInput,
} from '../business/HealthService';

interface RecordFormScreenProps {
  colors: AppThemeColors;
  editingRecord: HealthRecord | null;
  onSaved: () => Promise<void>;
  onCancel: () => void;
}

export default function RecordFormScreen({
  colors,
  editingRecord,
  onSaved,
  onCancel,
}: RecordFormScreenProps) {
  const [date, setDate] = useState(getTodayDate());
  const [steps, setSteps] = useState('');
  const [calories, setCalories] = useState('');
  const [water, setWater] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (editingRecord) {
      setDate(editingRecord.date);
      setSteps(String(editingRecord.steps));
      setCalories(String(editingRecord.calories));
      setWater(String(editingRecord.water));
      setErrorMsg(null);
    } else {
      setDate(getTodayDate());
      setSteps('');
      setCalories('');
      setWater('');
      setErrorMsg(null);
    }
  }, [editingRecord]);

  async function handleSubmit() {
    const validationError = validateRecordInput(date, steps, calories, water);
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setErrorMsg(null);
    if (editingRecord) {
      await editRecordService(editingRecord.id, date, steps, calories, water);
      Alert.alert('Updated', 'Health record updated.');
    } else {
      await addRecordService(date, steps, calories, water);
      Alert.alert('Saved', 'Health record saved.');
    }

    await onSaved();
  }

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.bg }]}
      contentContainerStyle={styles.pad}
    >
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.heading, { color: colors.text }]}>
          {editingRecord ? 'Update Health Record' : 'Add Daily Health Record'}
        </Text>

        {errorMsg ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{errorMsg}</Text>
          </View>
        ) : null}

        <Text style={[styles.label, { color: colors.text }]}>Date (YYYY-MM-DD)</Text>
        <TextInput
          value={date}
          onChangeText={setDate}
          placeholder="2026-08-18"
          placeholderTextColor={colors.subtext}
          style={[
            styles.input,
            { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text },
          ]}
        />

        <View style={styles.labelRow}>
          <Ionicons name="footsteps" size={16} color={colors.steps} />
          <Text style={[styles.label, { color: colors.text }]}>Steps Walked</Text>
        </View>
        <TextInput
          value={steps}
          onChangeText={setSteps}
          keyboardType="numeric"
          placeholder="e.g. 7850"
          placeholderTextColor={colors.subtext}
          style={[
            styles.input,
            { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text },
          ]}
        />

        <View style={styles.labelRow}>
          <Ionicons name="flame" size={16} color={colors.calories} />
          <Text style={[styles.label, { color: colors.text }]}>Calories Burned (kcal)</Text>
        </View>
        <TextInput
          value={calories}
          onChangeText={setCalories}
          keyboardType="numeric"
          placeholder="e.g. 420"
          placeholderTextColor={colors.subtext}
          style={[
            styles.input,
            { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text },
          ]}
        />

        <View style={styles.labelRow}>
          <Ionicons name="water" size={16} color={colors.water} />
          <Text style={[styles.label, { color: colors.text }]}>Water Intake (ml)</Text>
        </View>
        <TextInput
          value={water}
          onChangeText={setWater}
          keyboardType="numeric"
          placeholder="e.g. 2000"
          placeholderTextColor={colors.subtext}
          style={[
            styles.input,
            { backgroundColor: colors.inputBg, borderColor: colors.border, color: colors.text },
          ]}
        />

        <TouchableOpacity
          style={[styles.saveBtn, { backgroundColor: colors.primary }]}
          onPress={handleSubmit}
        >
          <Text style={[styles.saveBtnText, { color: colors.primaryText }]}>
            {editingRecord ? 'Update Record' : 'Save Record'}
          </Text>
        </TouchableOpacity>

        {editingRecord ? (
          <TouchableOpacity
            style={[styles.cancelBtn, { borderColor: colors.border }]}
            onPress={onCancel}
          >
            <Text style={[styles.cancelText, { color: colors.subtext }]}>Cancel</Text>
          </TouchableOpacity>
        ) : null}
      </View>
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
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 14,
  },
  errorBox: {
    backgroundColor: '#FEE2E2',
    borderColor: '#DC2626',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  errorText: {
    color: '#991B1B',
    fontSize: 13,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    fontSize: 15,
    marginTop: 6,
  },
  saveBtn: {
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 18,
  },
  saveBtnText: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  cancelBtn: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    marginTop: 10,
  },
  cancelText: {
    fontSize: 14,
    fontWeight: '600',
  },
});