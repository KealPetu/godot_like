import React, { useCallback, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { FlatTreeItem, TreeNode } from '../types/models';
import { flattenTree } from '../utils/flattenTree';
import { colors } from '../theme/colors';

const ROW_HEIGHT = 40;
const INDENT_WIDTH = 18;

interface TreeListProps<TMeta> {
  data: TreeNode<TMeta>[];
  defaultExpandedIds?: string[];
  // Inversión de dependencia: TreeList no sabe qué es un "Node2D" o una
  // "carpeta" — cada consumidor (SceneTreeList, FileSystemList) le inyecta
  // cómo pintar el icono/color para su propio dominio.
  renderIcon: (item: FlatTreeItem<TMeta>) => React.ReactNode;
  getAccentColor?: (item: FlatTreeItem<TMeta>) => string;
  onSelect?: (item: FlatTreeItem<TMeta>) => void;
}

export function TreeList<TMeta>({
  data,
  defaultExpandedIds = [],
  renderIcon,
  getAccentColor,
  onSelect,
}: TreeListProps<TMeta>) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    new Set(defaultExpandedIds)
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const flatData = useMemo(
    () => flattenTree(data, expandedIds),
    [data, expandedIds]
  );

  const toggleExpand = useCallback((id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handlePress = useCallback(
    (item: FlatTreeItem<TMeta>) => {
      setSelectedId(item.id);
      onSelect?.(item);
      if (item.hasChildren) {
        toggleExpand(item.id);
      }
    },
    [onSelect, toggleExpand]
  );

  const renderItem = useCallback(
    ({ item }: { item: FlatTreeItem<TMeta> }) => {
      const isSelected = item.id === selectedId;
      const accent = getAccentColor?.(item) ?? colors.textSecondary;

      return (
        <Pressable
          onPress={() => handlePress(item)}
          style={[
            styles.row,
            { paddingLeft: 12 + item.depth * INDENT_WIDTH },
            isSelected && styles.rowSelected,
          ]}
        >
          {item.hasChildren ? (
            <Text style={[styles.chevron, { color: accent }]}>
              {item.isExpanded ? '▾' : '▸'}
            </Text>
          ) : (
            <View style={styles.chevronPlaceholder} />
          )}

          <View style={styles.icon}>{renderIcon(item)}</View>

          <Text
            numberOfLines={1}
            style={[styles.label, { color: colors.textPrimary }]}
          >
            {item.label}
          </Text>
        </Pressable>
      );
    },
    [selectedId, handlePress, renderIcon, getAccentColor]
  );

  return (
    <FlashList
      data={flatData}
      renderItem={renderItem}
      estimatedItemSize={ROW_HEIGHT}
      keyExtractor={(item) => item.id}
    />
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: ROW_HEIGHT,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  rowSelected: {
    backgroundColor: colors.rowHover,
  },
  chevron: {
    width: 16,
    fontSize: 12,
    textAlign: 'center',
  },
  chevronPlaceholder: {
    width: 16,
  },
  icon: {
    width: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 14,
    marginLeft: 6,
    flexShrink: 1,
  },
});
