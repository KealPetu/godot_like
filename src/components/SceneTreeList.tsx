import React from 'react';
import { View } from 'react-native';
import { TreeList } from './TreeList';
import { FlatTreeItem, GodotNodeType, SceneNodeMeta } from '../types/models';
import { sceneTreeData } from '../data/mockData';
import { colors } from '../theme/colors';

const nodeTypeColor: Record<GodotNodeType, string> = {
  Node2D: colors.node2D,
  Node3D: colors.node3D,
  Control: colors.control,
  Script: colors.script,
  Audio: colors.accent,
};

function getColor(item: FlatTreeItem<SceneNodeMeta>) {
  return nodeTypeColor[item.meta.nodeType];
}

function Icon({ item }: { item: FlatTreeItem<SceneNodeMeta> }) {
  const color = getColor(item);
  return (
    <View
      style={{
        width: 10,
        height: 10,
        borderRadius: 3,
        backgroundColor: color,
      }}
    />
  );
}

export function SceneTreeList() {
  return (
    <TreeList<SceneNodeMeta>
      data={sceneTreeData}
      defaultExpandedIds={['root', 'player']}
      renderIcon={(item) => <Icon item={item} />}
      getAccentColor={getColor}
    />
  );
}
