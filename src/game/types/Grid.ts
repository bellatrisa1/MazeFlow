import { TileType } from "./TileType";

export interface Tile {
  row: number;
  col: number;
  type: TileType;
  rotation: number; // 0, 90, 180, 270 градусов
  fixed: boolean;   // старт и финиш нельзя вращать
}

export interface Grid {
  rows: number;
  cols: number;
  tiles: Tile[];
  startTile: { row: number; col: number };
  finishTile: { row: number; col: number };
}