/**
 * Paleta inspirada en el editor de Godot.
 * Fondo oscuro azulado -> reduce fatiga visual en sesiones largas de trabajo.
 * El color NO se usa aquí como "call to action" (a diferencia de una app de
 * consumo tipo Spotify), sino como CODIFICACIÓN SEMÁNTICA por tipo de nodo/dato.
 */
export const colors = {
  // Superficies
  background: '#202531',
  panel: '#2b2f3a',
  panelAlt: '#262b35',
  rowHover: '#323847',
  border: '#3a3f4b',

  // Texto
  textPrimary: '#e3e6ea',
  textSecondary: '#9099a8',
  textDisabled: '#5b6270',

  // Acento de marca
  accent: '#478cbf', // "Godot blue"

  // Codificación semántica por tipo (Scene Tree / FileSystem)
  node2D: '#6fc276',
  node3D: '#fc7272',
  control: '#8da5f3',
  script: '#f9a66d',
  folder: '#ffe081',
  file: '#c7ccd6',

  // Estados de inputs (Inspector)
  inputBg: '#1c2027',
  inputBorderFocus: '#478cbf',
  toggleOn: '#478cbf',
  toggleOff: '#454b59',
};

export type AppColors = typeof colors;
