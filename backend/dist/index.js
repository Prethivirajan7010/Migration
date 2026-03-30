"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const env_1 = require("./config/env");
const app_1 = require("./app");
const userRepository_1 = require("./repositories/userRepository");
async function start() {
    await (0, userRepository_1.ensureDefaultUsers)();
    const app = (0, app_1.createApp)();
    app.listen(env_1.env.port, () => {
        console.log(`Migration Works API listening on port ${env_1.env.port}`);
    });
}
start().catch((error) => {
    console.error(error);
    process.exit(1);
});
