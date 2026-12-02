import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Keyboard,
} from 'react-native';
import { calculatePay, parseInput } from '../utils/payCalculator';

export default function MainScreen() {
  // State for the three inputs (stored as text, exactly what the user typed)
  const [hours, setHours] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  // State for the calculated result and any validation error
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    Keyboard.dismiss();

    const h = parseInput(hours);
    const r = parseInput(hourlyRate);
    const t = parseInput(taxRate);

    if (h === null || r === null || t === null) {
      setError('Please enter valid, non-negative numbers in all fields.');
      setResult(null);
      return;
    }
    if (t > 100) {
      setError('Tax rate must be between 0 and 100 (%).');
      setResult(null);
      return;
    }

    setError('');
    setResult(calculatePay(h, r, t / 100)); // tax rate entered as %, e.g. 13 -> 0.13
  };

  const handleClear = () => {
    setHours('');
    setHourlyRate('');
    setTaxRate('');
    setResult(null);
    setError('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Pay Calculator</Text>

      <Text style={styles.label}>Number of hours worked</Text>
      <TextInput
        style={styles.input}
        value={hours}
        onChangeText={setHours}
        keyboardType="numeric"
        placeholder="e.g. 45"
      />

      <Text style={styles.label}>Hourly rate ($)</Text>
      <TextInput
        style={styles.input}
        value={hourlyRate}
        onChangeText={setHourlyRate}
        keyboardType="numeric"
        placeholder="e.g. 20"
      />

      <Text style={styles.label}>Tax rate (%)</Text>
      <TextInput
        style={styles.input}
        value={taxRate}
        onChangeText={setTaxRate}
        keyboardType="numeric"
        placeholder="e.g. 13"
      />

      <View style={styles.buttonRow}>
        <Pressable style={[styles.button, styles.primary]} onPress={handleCalculate}>
          <Text style={styles.buttonText}>Calculate</Text>
        </Pressable>
        <Pressable style={[styles.button, styles.secondary]} onPress={handleClear}>
          <Text style={[styles.buttonText, styles.secondaryText]}>Clear</Text>
        </Pressable>
      </View>

      {error !== '' && <Text style={styles.error}>{error}</Text>}

      {result && (
        <View style={styles.results}>
          <ResultRow label="Pay" value={result.pay} />
          <ResultRow label="Overtime pay" value={result.overtimePay} />
          <ResultRow label="Total pay" value={result.totalPay} bold />
          <ResultRow label="Tax" value={result.tax} />
        </View>
      )}
    </ScrollView>
  );
}

function ResultRow({ label, value, bold }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.rowValue, bold && styles.bold]}>${value.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f5f6fa', flexGrow: 1 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16, color: '#1e2a3a' },
  label: { fontSize: 16, marginTop: 12, marginBottom: 6, color: '#333' },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  buttonRow: { flexDirection: 'row', marginTop: 20, gap: 12 },
  button: { flex: 1, paddingVertical: 14, borderRadius: 8, alignItems: 'center' },
  primary: { backgroundColor: '#2f6fed' },
  secondary: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#2f6fed' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  secondaryText: { color: '#2f6fed' },
  error: { color: '#c62828', marginTop: 16, fontSize: 15 },
  results: {
    marginTop: 24,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd',
  },
  rowLabel: { fontSize: 16, color: '#444' },
  rowValue: { fontSize: 16, color: '#111' },
  bold: { fontWeight: '700' },
});
