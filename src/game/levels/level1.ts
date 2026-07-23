import { Grid } from '../types/Grid';
import { TileType } from '../types/TileType';

export const level1: Grid = {
  rows: 5,
  cols: 5,
  startTile: { row: 0, col: 2 },
  finishTile: { row: 4, col: 2 },
  tiles: [
    // Строка 0
    { row: 0, col: 0, type: TileType.Curve, rotation: 0, fixed: false },
    { row: 0, col: 1, type: TileType.Straight, rotation: 0, fixed: false },
    { row: 0, col: 2, type: TileType.Start, rotation: 0, fixed: true },
    { row: 0, col: 3, type: TileType.Curve, rotation: 90, fixed: false },
    { row: 0, col: 4, type: TileType.Empty, rotation: 0, fixed: false },
    // Строка 1
    { row: 1, col: 0, type: TileType.Straight, rotation: 90, fixed: false },
    { row: 1, col: 1, type: TileType.Curve, rotation: 0, fixed: false },
    { row: 1, col: 2, type: TileType.Straight, rotation: 90, fixed: false },
    { row: 1, col: 3, type: TileType.Curve, rotation: 270, fixed: false },
    { row: 1, col: 4, type: TileType.Empty, rotation: 0, fixed: false },
    // Строка 2
    { row: 2, col: 0, type: TileType.Curve, rotation: 90, fixed: false },
    { row: 2, col: 1, type: TileType.TShape, rotation: 90, fixed: false },
    { row: 2, col: 2, type: TileType.Cross, rotation: 0, fixed: false },
    { row: 2, col: 3, type: TileType.Straight, rotation: 0, fixed: false },
    { row: 2, col: 4, type: TileType.Empty, rotation: 0, fixed: false },
    // Строка 3
    { row: 3, col: 0, type: TileType.Empty, rotation: 0, fixed: false },
    { row: 3, col: 1, type: TileType.Curve, rotation: 0, fixed: false },
    { row: 3, col: 2, type: TileType.Straight, rotation: 90, fixed: false },
    { row: 3, col: 3, type: TileType.Curve, rotation: 180, fixed: false },
    { row: 3, col: 4, type: TileType.Empty, rotation: 0, fixed: false },
    // Строка 4
    { row: 4, col: 0, type: TileType.Empty, rotation: 0, fixed: false },
    { row: 4, col: 1, type: TileType.Empty, rotation: 0, fixed: false },
    { row: 4, col: 2, type: TileType.Finish, rotation: 0, fixed: true },
    { row: 4, col: 3, type: TileType.Empty, rotation: 0, fixed: false },
    { row: 4, col: 4, type: TileType.Empty, rotation: 0, fixed: false },
  ],
};
