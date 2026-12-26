import database from "../../../../infra/database";

const variavelNaoUsada = 1;

export async function GET() {
  const versionResult = await database.query(
    "SELECT split_part(current_setting('server_version'), ' ', 1) AS server_version;",
  );
  const maxConnectionsResult = await database.query("SHOW max_connections;");
  const openedConnectionsResult = await database.query(
    "SELECT count(*)::int FROM pg_stat_activity WHERE datname = current_database();",
  );

  return Response.json({
    updated_at: new Date().toISOString(),
    dependencies: {
      database: {
        version: versionResult.rows[0].server_version,
        max_connections: Number(maxConnectionsResult.rows[0].max_connections),
        opened_connections: openedConnectionsResult.rows[0].count,
      },
    },
  });
}
