import { Grid, Tile } from '../types/Grid';
import { GameState } from './GameState';
import { getConnections, areConnected } from './PathLogic';
import { Connection } from '../types/TileType';

export class GameEngine {
  private state: GameState;

  constructor(grid: Grid) {
    this.state = {
      grid: JSON.parse(JSON.stringify(grid)), // Глубокое копирование
      solved: false,
    };
  }

  getState(): GameState {
    return this.state;
  }

  rotateTile(row: number, col: number): boolean {
    try {
      const tile = this.state.grid.tiles.find(
        (t) => t.row === row && t.col === col
      );

      if (!tile) {
        console.log('Tile not found:', { row, col });
        return false;
      }

      if (tile.fixed) {
        console.log('Tile is fixed:', { row, col });
        return false;
      }

      tile.rotation = (tile.rotation + 90) % 360;
      this.checkSolution();
      return true;
    } catch (error) {
      console.error('rotateTile error:', error);
      return false;
    }
  }

  private checkSolution(): boolean {
    try {
      const visited = new Set<string>();
      const start = this.state.grid.tiles.find(
        (t) =>
          t.row === this.state.grid.startTile.row &&
          t.col === this.state.grid.startTile.col
      );

      if (!start) return false;

      this.dfs(start, visited);

      const finish = this.state.grid.tiles.find(
        (t) =>
          t.row === this.state.grid.finishTile.row &&
          t.col === this.state.grid.finishTile.col
      );

      const solved = finish
        ? visited.has(`${finish.row},${finish.col}`)
        : false;

      this.state.solved = solved;
      return solved;
    } catch (error) {
      console.error('checkSolution error:', error);
      return false;
    }
  }

  private dfs(tile: Tile, visited: Set<string>) {
    const key = `${tile.row},${tile.col}`;
    if (visited.has(key)) return;
    visited.add(key);

    const connections = getConnections(tile.type, tile.rotation);

    const neighbors = [
      { dr: -1, dc: 0, dir: Connection.Top },
      { dr: 1, dc: 0, dir: Connection.Bottom },
      { dr: 0, dc: -1, dir: Connection.Left },
      { dr: 0, dc: 1, dir: Connection.Right },
    ];

    for (const { dr, dc, dir } of neighbors) {
      const neighbor = this.state.grid.tiles.find(
        (t) => t.row === tile.row + dr && t.col === tile.col + dc
      );
      if (!neighbor) continue;

      const neighborConnections = getConnections(
        neighbor.type,
        neighbor.rotation
      );
      if (areConnected(connections, neighborConnections, dir)) {
        this.dfs(neighbor, visited);
      }
    }
  }
}
