import {
  FileSystemMeta,
  InspectorProperty,
  SceneNodeMeta,
  TreeNode,
} from '../types/models';

// ---------------------------------------------------------------------------
// Scene Tree mock (jerarquía típica de un juego 2D simple)
// ---------------------------------------------------------------------------

export const sceneTreeData: TreeNode<SceneNodeMeta>[] = [
  {
    id: 'root',
    label: 'Main',
    meta: { kind: 'sceneNode', nodeType: 'Node2D' },
    children: [
      {
        id: 'player',
        label: 'Player',
        meta: { kind: 'sceneNode', nodeType: 'Node2D' },
        children: [
          { id: 'player-sprite', label: 'Sprite2D', meta: { kind: 'sceneNode', nodeType: 'Node2D' } },
          { id: 'player-collision', label: 'CollisionShape2D', meta: { kind: 'sceneNode', nodeType: 'Node2D' } },
          { id: 'player-script', label: 'player.gd', meta: { kind: 'sceneNode', nodeType: 'Script' } },
        ],
      },
      {
        id: 'ui',
        label: 'UI',
        meta: { kind: 'sceneNode', nodeType: 'Control' },
        children: [
          { id: 'ui-hud', label: 'HUD', meta: { kind: 'sceneNode', nodeType: 'Control' } },
          { id: 'ui-pause', label: 'PauseMenu', meta: { kind: 'sceneNode', nodeType: 'Control' } },
        ],
      },
      {
        id: 'world',
        label: 'World3D',
        meta: { kind: 'sceneNode', nodeType: 'Node3D' },
        children: [
          { id: 'world-terrain', label: 'Terrain', meta: { kind: 'sceneNode', nodeType: 'Node3D' } },
          { id: 'world-light', label: 'DirectionalLight3D', meta: { kind: 'sceneNode', nodeType: 'Node3D' } },
        ],
      },
      {
        id: 'audio',
        label: 'AudioManager',
        meta: { kind: 'sceneNode', nodeType: 'Audio' },
        children: [
          { id: 'audio-music', label: 'MusicPlayer', meta: { kind: 'sceneNode', nodeType: 'Audio' } },
          { id: 'audio-sfx', label: 'SfxPlayer', meta: { kind: 'sceneNode', nodeType: 'Audio' } },
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// FileSystem Dock mock
// ---------------------------------------------------------------------------

export const fileSystemData: TreeNode<FileSystemMeta>[] = [
  {
    id: 'res',
    label: 'res://',
    meta: { kind: 'fsEntry', entryType: 'folder' },
    children: [
      {
        id: 'scenes',
        label: 'scenes',
        meta: { kind: 'fsEntry', entryType: 'folder' },
        children: [
          { id: 'main-tscn', label: 'main.tscn', meta: { kind: 'fsEntry', entryType: 'scene', sizeKb: 12 } },
          { id: 'player-tscn', label: 'player.tscn', meta: { kind: 'fsEntry', entryType: 'scene', sizeKb: 8 } },
        ],
      },
      {
        id: 'scripts',
        label: 'scripts',
        meta: { kind: 'fsEntry', entryType: 'folder' },
        children: [
          { id: 'player-gd', label: 'player.gd', meta: { kind: 'fsEntry', entryType: 'script', sizeKb: 3 } },
          { id: 'enemy-gd', label: 'enemy.gd', meta: { kind: 'fsEntry', entryType: 'script', sizeKb: 2 } },
        ],
      },
      {
        id: 'assets',
        label: 'assets',
        meta: { kind: 'fsEntry', entryType: 'folder' },
        children: [
          { id: 'sprite-png', label: 'player_sprite.png', meta: { kind: 'fsEntry', entryType: 'image', sizeKb: 64 } },
          { id: 'jump-wav', label: 'jump.wav', meta: { kind: 'fsEntry', entryType: 'audio', sizeKb: 128 } },
        ],
      },
      { id: 'project-godot', label: 'project.godot', meta: { kind: 'fsEntry', entryType: 'other', sizeKb: 1 } },
    ],
  },
];

// ---------------------------------------------------------------------------
// Inspector mock (propiedades del nodo "Player" seleccionado)
// ---------------------------------------------------------------------------

export const inspectorData: InspectorProperty[] = [
  { id: 'pos-x', group: 'Transform', label: 'Position X', type: 'number', value: 128 },
  { id: 'pos-y', group: 'Transform', label: 'Position Y', type: 'number', value: 256 },
  { id: 'rotation', group: 'Transform', label: 'Rotation', type: 'number', value: 0 },
  { id: 'scale', group: 'Transform', label: 'Scale', type: 'number', value: 1 },
  { id: 'visible', group: 'Visibility', label: 'Visible', type: 'boolean', value: true },
  { id: 'modulate', group: 'Visibility', label: 'Modulate', type: 'color', value: '#ffffff' },
  { id: 'z-index', group: 'Visibility', label: 'Z Index', type: 'number', value: 0 },
  {
    id: 'process-mode',
    group: 'Node',
    label: 'Process Mode',
    type: 'enum',
    value: 'Inherit',
    options: ['Inherit', 'Pausable', 'Always', 'Disabled'],
  },
  { id: 'name', group: 'Node', label: 'Name', type: 'text', value: 'Player' },
];
