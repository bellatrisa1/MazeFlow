import { Tile } from '../types/Grid';
import { ThemeColors } from '../themes/ThemeConfig';
import TileRenderer from './TileRenderer';

interface Props {
  tiles: Tile[];
  size: number;
  offsetX: number;
  offsetY: number;
  theme: ThemeColors;
  selectedTile: { row: number; col: number } | null;
}

export default function GridRenderer({
  tiles,
  size,
  offsetX,
  offsetY,
  theme,
  selectedTile,
}: Props) {
  return (
    <>
      {tiles.map((tile) => (
        <TileRenderer
          key={`${tile.row}-${tile.col}`}
          type={tile.type}
          rotation={tile.rotation}
          size={size}
          x={offsetX + tile.col * size}
          y={offsetY + tile.row * size}
          theme={theme}
          selected={
            selectedTile?.row === tile.row && selectedTile?.col === tile.col
          }
        />
      ))}
    </>
  );
}
