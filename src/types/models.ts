// ---------------------------------------------------------------------------
// Modelos genéricos de árbol (reutilizados por Scene Tree y FileSystem)
// ---------------------------------------------------------------------------

export interface TreeNode<TMeta> {
  id: string;
  label: string;
  meta: TMeta;
  children?: TreeNode<TMeta>[];
}

// Resultado de "aplanar" un árbol para poder usarlo en FlatList/FlashList
// sin anidar listas virtualizadas (clave para performance de scroll).
export interface FlatTreeItem<TMeta> {
  id: string;
  label: string;
  meta: TMeta;
  depth: number;
  hasChildren: boolean;
  isExpanded: boolean;
}

// ---------------------------------------------------------------------------
// Scene Tree (árbol de nodos de una escena)
// ---------------------------------------------------------------------------

export type GodotNodeType = 'Node2D' | 'Node3D' | 'Control' | 'Script' | 'Audio';

export interface SceneNodeMeta {
  kind: 'sceneNode';
  nodeType: GodotNodeType;
}

// ---------------------------------------------------------------------------
// FileSystem Dock (archivos/carpetas del proyecto)
// ---------------------------------------------------------------------------

export type FileSystemKind = 'folder' | 'scene' | 'script' | 'image' | 'audio' | 'other';

export interface FileSystemMeta {
  kind: 'fsEntry';
  entryType: FileSystemKind;
  sizeKb?: number;
}

// ---------------------------------------------------------------------------
// Inspector (propiedades editables del nodo seleccionado)
// ---------------------------------------------------------------------------

export type InspectorFieldType = 'text' | 'number' | 'boolean' | 'color' | 'enum';

export interface InspectorProperty {
  id: string;
  group: string; // p.ej. "Transform", "Visibility"
  label: string;
  type: InspectorFieldType;
  value: string | number | boolean;
  options?: string[]; // para type === 'enum'
}
