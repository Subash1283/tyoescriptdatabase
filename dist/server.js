"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const app_js_1 = __importDefault(require("./app.js"));
const port = process.env.PORT || 5000;
dotenv_1.default.config();
app_js_1.default.listen(port, () => {
    console.log("The server is running at " + port);
});
//# sourceMappingURL=server.js.map