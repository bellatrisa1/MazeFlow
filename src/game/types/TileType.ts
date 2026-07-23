export enum TileType {
  Empty = 'empty',
  Straight = 'straight', // ─ прямая
  Curve = 'curve', // ┘ поворот
  TShape = 'tshape', // ┬ Т-образный
  Cross = 'cross', // ┼ крест
  Start = 'start', // 🟢 старт
  Finish = 'finish', // 🏁 финиш
}

export enum Connection {
  Top = 'top',
  Right = 'right',
  Bottom = 'bottom',
  Left = 'left',
}
