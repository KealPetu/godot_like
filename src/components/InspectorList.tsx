import React, { useMemo, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { InspectorProperty } from '../types/models';
import { inspectorData } from '../data/mockData';
import { colors } from '../theme/colors';

// Agrupamos las propiedades por `group` (Transform, Visibility, Node...)
// e inyectamos "filas de encabezado" sintéticas para poder usar UNA sola
// lista virtualizada en lugar de <SectionList> anidando renders costosos.
type Row =
  | { kind: 'header'; id: string; title: string }
  | { kind: 'property'; id: string; property: InspectorProperty };

function buildRows(properties: InspectorProperty[]): Row[] {
  const rows: Row[] = [];
  let lastGroup: string | null = null;

  for (const property of properties) {
    if (property.group !== lastGroup) {
      rows.push({ kind: 'header', id: `header-${property.group}`, title: property.group });
      lastGroup = property.group;
    }
    rows.push({ kind: 'property', id: property.id, property });
  }

  return rows;
}

function PropertyField({ property }: { property: InspectorProperty }) {
  const [localValue, setLocalValue] = useState(property.value);

  switch (property.type) {
    case 'boolean':
      return (
        <Switch
          value={Boolean(localValue)}
          onValueChange={(v) => setLocalValue(v)}
          trackColor={{ true: colors.toggleOn, false: colors.toggleOff }}
        />
      );

    case 'color':
      return (
        <View style={styles.colorRow}>
          <View
            style={[styles.colorSwatch, { backgroundColor: String(localValue) }]}
          />
          <Text style={styles.valueText}>{String(localValue)}</Text>
        </View>
      );

    case 'enum':
      return (
        <Pressable style={styles.enumPill}>
          <Text style={styles.valueText}>{String(localValue)}</Text>
          <Text style={styles.chevronDown}>▾</Text>
        </Pressable>
      );

    case 'number':
    case 'text':
    default:
      return (
        <TextInput
          value={String(localValue)}
          onChangeText={(t) => setLocalValue(t)}
          keyboardType={property.type === 'number' ? 'numeric' : 'default'}
          style={styles.input}
          placeholderTextColor={colors.textDisabled}
        />
      );
  }
}

export function InspectorList() {
  const rows = useMemo(() => buildRows(inspectorData), []);

  return (
    <FlashList
      data={rows}
      estimatedItemSize={44}
      keyExtractor={(row) => row.id}
      renderItem={({ item }) => {
        if (item.kind === 'header') {
          return (
            <View style={styles.header}>
              <Text style={styles.headerText}>{item.title}</Text>
            </View>
          );
        }
        return (
          <View style={styles.propertyRow}>
            <Text style={styles.propertyLabel}>{item.property.label}</Text>
            <View style={styles.propertyValue}>
              <PropertyField property={item.property} />
            </View>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.panelAlt,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  headerText: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  propertyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 44,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  propertyLabel: {
    flex: 1,
    color: colors.textSecondary,
    fontSize: 13,
  },
  propertyValue: {
    flex: 1,
    alignItems: 'flex-end',
  },
  input: {
    backgroundColor: colors.inputBg,
    color: colors.textPrimary,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minWidth: 90,
    textAlign: 'right',
    fontSize: 13,
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  colorSwatch: {
    width: 14,
    height: 14,
    borderRadius: 3,
    marginRight: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  enumPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  chevronDown: {
    color: colors.textSecondary,
    marginLeft: 4,
    fontSize: 10,
  },
  valueText: {
    color: colors.textPrimary,
    fontSize: 13,
  },
});
