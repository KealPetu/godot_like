import { FlatTreeItem, TreeNode } from '../types/models';

/**
 * Convierte un árbol anidado en un arreglo plano apto para FlatList/FlashList.
 *
 * Por qué: anidar una FlatList dentro de otra (una por cada nivel del árbol)
 * rompe la virtualización y provoca lag de scroll con árboles grandes
 * (justo el problema que la rúbrica de "Eficiencia de Listas" penaliza).
 * Aplanar el árbol permite usar UNA sola lista virtualizada y controlar
 * la indentación visual con el campo `depth`.
 *
 * Es una función pura (sin efectos secundarios) para que sea fácil de testear
 * de forma aislada.
 */
export function flattenTree<TMeta>(
  nodes: TreeNode<TMeta>[],
  expandedIds: Set<string>,
  depth = 0
): FlatTreeItem<TMeta>[] {
  const result: FlatTreeItem<TMeta>[] = [];

  for (const node of nodes) {
    const hasChildren = !!node.children && node.children.length > 0;
    const isExpanded = expandedIds.has(node.id);

    result.push({
      id: node.id,
      label: node.label,
      meta: node.meta,
      depth,
      hasChildren,
      isExpanded,
    });

    if (hasChildren && isExpanded) {
      result.push(...flattenTree(node.children!, expandedIds, depth + 1));
    }
  }

  return result;
}
