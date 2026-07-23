import { TileType, Connection } from '../types/TileType';

// Возвращает массив соединений для тайла с учётом его поворота
export function getConnections(type: TileType, rotation: number): Connection[] {
  let connections: Connection[] = [];

  switch (type) {
    case TileType.Empty:
      return [];
    case TileType.Start:
    case TileType.Finish:
      return [
        Connection.Top,
        Connection.Right,
        Connection.Bottom,
        Connection.Left,
      ];
    case TileType.Straight:
      connections = [Connection.Top, Connection.Bottom];
      break;
    case TileType.Curve:
      connections = [Connection.Top, Connection.Right];
      break;
    case TileType.TShape:
      connections = [Connection.Top, Connection.Right, Connection.Bottom];
      break;
    case TileType.Cross:
      return [
        Connection.Top,
        Connection.Right,
        Connection.Bottom,
        Connection.Left,
      ];
  }

  // Поворачиваем соединения
  const rotationSteps = (rotation / 90) % 4;
  for (let i = 0; i < rotationSteps; i++) {
    connections = connections.map(rotateConnection);
  }

  return connections;
}

function rotateConnection(conn: Connection): Connection {
  const order = [
    Connection.Top,
    Connection.Right,
    Connection.Bottom,
    Connection.Left,
  ];
  const idx = order.indexOf(conn);
  return order[(idx + 1) % 4];
}

// Проверяет, соединены ли два соседних тайла
export function areConnected(
  tile1Connections: Connection[],
  tile2Connections: Connection[],
  direction: Connection
): boolean {
  const opposite: Record<Connection, Connection> = {
    [Connection.Top]: Connection.Bottom,
    [Connection.Right]: Connection.Left,
    [Connection.Bottom]: Connection.Top,
    [Connection.Left]: Connection.Right,
  };

  return (
    tile1Connections.includes(direction) &&
    tile2Connections.includes(opposite[direction])
  );
}
