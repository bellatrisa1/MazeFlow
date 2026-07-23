import { Group, Path, RoundedRect, Shadow } from '@shopify/react-native-skia';
import { TileType, Connection } from '../types/TileType';
import { getConnections } from '../engine/PathLogic';
import { ThemeColors } from '../themes/ThemeConfig';

interface Props {
  type: TileType;
  rotation: number;
  size: number;
  x: number;
  y: number;
  theme: ThemeColors;
  selected: boolean;
}

export default function TileRenderer({
  type,
  rotation,
  size,
  x,
  y,
  theme,
  selected,
}: Props) {
  const padding = size * 0.15;
  const innerSize = size - padding * 2;

  if (type === TileType.Empty) return null;

  const tilePath = createTilePath(
    type,
    x + padding,
    y + padding,
    innerSize,
    rotation
  );

  // Точки для старта и финиша
  const cx = x + size / 2;
  const cy = y + size / 2;
  const dotRadius = size * 0.08;

  const dotPath = `M ${cx - dotRadius} ${cy} A ${dotRadius} ${dotRadius} 0 1 0 ${cx + dotRadius} ${cy} A ${dotRadius} ${dotRadius} 0 1 0 ${cx - dotRadius} ${cy} Z`;

  return (
    <Group>
      <Shadow dx={2} dy={2} blur={6} color={theme.shadowColor} />

      <RoundedRect
        x={x + padding}
        y={y + padding}
        width={innerSize}
        height={innerSize}
        r={8}
        color={selected ? 'rgba(255,255,255,0.9)' : theme.tileFill}
      />
      <RoundedRect
        x={x + padding}
        y={y + padding}
        width={innerSize}
        height={innerSize}
        r={8}
        color={theme.tileBorder}
        style="stroke"
        strokeWidth={1.5}
      />

      {/* Дорожка */}
      <Path
        path={tilePath}
        style="stroke"
        strokeWidth={size * 0.12}
        color={
          type === TileType.Start
            ? theme.startColor
            : type === TileType.Finish
              ? theme.finishColor
              : theme.pathColor
        }
        strokeCap="round"
        strokeJoin="round"
      />

      {/* Точка старта */}
      {type === TileType.Start && (
        <Path path={dotPath} color={theme.startColor} style="fill" />
      )}

      {/* Точка финиша */}
      {type === TileType.Finish && (
        <Path path={dotPath} color={theme.finishColor} style="fill" />
      )}
    </Group>
  );
}

function createTilePath(
  type: TileType,
  x: number,
  y: number,
  size: number,
  rotation: number
): string {
  const connections = getConnections(type, rotation);
  const cx = x + size / 2;
  const cy = y + size / 2;

  let path = '';

  if (connections.includes(Connection.Top)) {
    path += `M ${cx} ${cy} L ${cx} ${y} `;
  }
  if (connections.includes(Connection.Bottom)) {
    path += `M ${cx} ${cy} L ${cx} ${y + size} `;
  }
  if (connections.includes(Connection.Left)) {
    path += `M ${cx} ${cy} L ${x} ${cy} `;
  }
  if (connections.includes(Connection.Right)) {
    path += `M ${cx} ${cy} L ${x + size} ${cy} `;
  }

  return path.trim();
}
