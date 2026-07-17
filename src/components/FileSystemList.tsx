import React from 'react';
import { Text } from 'react-native';
import { TreeList } from './TreeList';
import { FileSystemKind, FileSystemMeta, FlatTreeItem } from '../types/models';
import { fileSystemData } from '../data/mockData';
import { colors } from '../theme/colors';

const kindColor: Record<FileSystemKind, string> = {
  folder: colors.folder,
  scene: colors.node2D,
  script: colors.script,
  image: colors.control,
  audio: colors.accent,
  other: colors.textSecondary,
};

const kindGlyph: Record<FileSystemKind, string> = {
  folder: '📁',
  scene: '🎬',
  script: '📜',
  image: '🖼',
  audio: '🔊',
  other: '📄',
};

function getColor(item: FlatTreeItem<FileSystemMeta>) {
  return kindColor[item.meta.entryType];
}

function Icon({ item }: { item: FlatTreeItem<FileSystemMeta> }) {
  return <Text style={{ fontSize: 12 }}>{kindGlyph[item.meta.entryType]}</Text>;
}

export function FileSystemList() {
  return (
    <TreeList<FileSystemMeta>
      data={fileSystemData}
      defaultExpandedIds={['res']}
      renderIcon={(item) => <Icon item={item} />}
      getAccentColor={getColor}
    />
  );
}
