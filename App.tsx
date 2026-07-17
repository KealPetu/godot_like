import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SceneTreeList } from './src/components/SceneTreeList';
import { FileSystemList } from './src/components/FileSystemList';
import { InspectorList } from './src/components/InspectorList';
import { colors } from './src/theme/colors';

type TabKey = 'scene' | 'filesystem' | 'inspector';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'scene', label: 'Scene' },
  { key: 'filesystem', label: 'FileSystem' },
  { key: 'inspector', label: 'Inspector' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('scene');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <View style={styles.tabBar}>
        {TABS.map((tab) => {
          const isActive = tab.key === activeTab;
          return (
            <Pressable
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              style={[styles.tabButton, isActive && styles.tabButtonActive]}
            >
              <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.content}>
        {activeTab === 'scene' && <SceneTreeList />}
        {activeTab === 'filesystem' && <FileSystemList />}
        {activeTab === 'inspector' && <InspectorList />}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.panel,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabButtonActive: {
    borderBottomColor: colors.accent,
  },
  tabLabel: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  tabLabelActive: {
    color: colors.textPrimary,
  },
  content: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
