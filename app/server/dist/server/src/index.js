"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const node_path_1 = __importDefault(require("node:path"));
const notes_1 = require("./routes/notes");
const problems_1 = require("./routes/problems");
const path_1 = require("./utils/path");
const app = (0, express_1.default)();
const port = Number(process.env.PORT ?? '3001');
const clientDistPath = node_path_1.default.join(path_1.paths.projectRoot, 'app', 'client', 'dist');
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.static(clientDistPath));
app.get('/api/health', (_request, response) => {
    response.json({ ok: true });
});
app.use('/api/problems', problems_1.problemsRouter);
app.use('/api/notes', notes_1.notesRouter);
app.get(/^(?!\/api).*/, (_request, response) => {
    response.sendFile(node_path_1.default.join(clientDistPath, 'index.html'));
});
app.use((error, _request, response, _next) => {
    response.status(500).json({
        message: error.message || '服务端异常',
    });
});
app.listen(port, () => {
    console.log(`LTCD server running at http://localhost:${port}`);
});
