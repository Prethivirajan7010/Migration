import { env } from "./config/env";
import { createApp } from "./app";
import { ensureDefaultUsers } from "./repositories/userRepository";

async function start() {
  await ensureDefaultUsers();
  const app = createApp();
  app.listen(env.port, () => {
    console.log(`Migration Works API listening on port ${env.port}`);
  });
}

start().catch((error) => {
  console.error(error);
  process.exit(1);
});
