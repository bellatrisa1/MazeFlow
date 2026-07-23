import {
  StyleSheet,
  useWindowDimensions,
  View,
  Alert,
  TouchableOpacity,
  Text,
} from 'react-native';
import { useState, useRef } from 'react';
import { GameEngine } from '../engine/GameEngine';
import { level1 } from '../levels/level1';
import { SpringGarden } from '../themes/ThemeConfig';
import { TileType } from '../types/TileType';
import { Tile } from '../types/Grid';

const PADDING = 24;

export default function GameBoard() {
  const { width, height } = useWindowDimensions();
  const [grid, setGrid] = useState(() => JSON.parse(JSON.stringify(level1)));
  const engineRef = useRef(new GameEngine(JSON.parse(JSON.stringify(level1))));
  const theme = SpringGarden;

  const maxBoardWidth = width - PADDING * 2;
  const maxBoardHeight = height * 0.6;
  const cellSize = Math.min(
    maxBoardWidth / grid.cols,
    maxBoardHeight / grid.rows
  );

  const boardWidth = cellSize * grid.cols;

  const handlePress = (row: number, col: number) => {
    const rotated = engineRef.current.rotateTile(row, col);

    if (rotated) {
      const newState = engineRef.current.getState();
      setGrid({ ...newState.grid, tiles: [...newState.grid.tiles] });

      if (newState.solved) {
        Alert.alert('🎉 Победа!', 'Ты соединил путь!', [{ text: 'OK' }]);
      }
    }
  };

  const getTileEmoji = (tile: Tile) => {
    const type = tile.type;
    const rot = tile.rotation;

    switch (type) {
      case TileType.Start:
        return '🟢';
      case TileType.Finish:
        return '🏁';
      case TileType.Straight:
        return rot % 180 === 0 ? '║' : '═';
      case TileType.Curve:
        switch (rot) {
          case 0:
            return '╚';
          case 90:
            return '╔';
          case 180:
            return '╗';
          case 270:
            return '╝';
          default:
            return '╚';
        }
      case TileType.TShape:
        switch (rot) {
          case 0:
            return '╩';
          case 90:
            return '╠';
          case 180:
            return '╦';
          case 270:
            return '╣';
          default:
            return '╩';
        }
      case TileType.Cross:
        return '╬';
      default:
        return '';
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.board, { marginTop: boardWidth / 2 }]}>
        {Array.from({ length: grid.rows }).map((_, row) => (
          <View key={row} style={styles.row}>
            {grid.tiles
              .filter((t: Tile) => t.row === row)
              .sort((a: Tile, b: Tile) => a.col - b.col)
              .map((tile: Tile) => (
                <TouchableOpacity
                  key={`${tile.row}-${tile.col}`}
                  style={[
                    styles.cell,
                    {
                      width: cellSize,
                      height: cellSize,
                      backgroundColor:
                        tile.type === TileType.Empty
                          ? 'transparent'
                          : tile.fixed
                            ? 'rgba(255,255,255,0.5)'
                            : 'rgba(255,255,255,0.7)',
                      borderRadius: 8,
                      borderWidth: tile.type !== TileType.Empty ? 1.5 : 0,
                      borderColor: theme.tileBorder,
                      shadowColor: theme.shadowColor,
                      shadowOffset: { width: 2, height: 2 },
                      shadowOpacity: 0.5,
                      shadowRadius: 6,
                      elevation: 3,
                    },
                  ]}
                  onPress={() => handlePress(tile.row, tile.col)}
                  disabled={tile.fixed || tile.type === TileType.Empty}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.tileText,
                      { color: theme.pathColor, fontSize: cellSize * 0.5 },
                    ]}
                  >
                    {getTileEmoji(tile)}
                  </Text>
                </TouchableOpacity>
              ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  board: {
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: 2,
  },
  tileText: {
    fontWeight: 'bold',
  },
});
