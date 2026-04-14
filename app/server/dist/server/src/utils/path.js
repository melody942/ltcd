"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.paths = void 0;
exports.getProblemNotePath = getProblemNotePath;
const node_fs_1 = __importDefault(require("node:fs"));
const node_path_1 = __importDefault(require("node:path"));
function resolveProjectRoot() {
    let current = __dirname;
    while (true) {
        const hasData = node_fs_1.default.existsSync(node_path_1.default.join(current, 'data', 'hot100.json'));
        const hasTemplate = node_fs_1.default.existsSync(node_path_1.default.join(current, 'templates', 'problem-note.md'));
        if (hasData && hasTemplate) {
            return current;
        }
        const parent = node_path_1.default.dirname(current);
        if (parent === current) {
            throw new Error(`无法定位项目根目录：${__dirname}`);
        }
        current = parent;
    }
}
const projectRoot = resolveProjectRoot();
exports.paths = {
    projectRoot,
    hot100Data: node_path_1.default.join(projectRoot, 'data', 'hot100.json'),
    noteTemplate: node_path_1.default.join(projectRoot, 'templates', 'problem-note.md'),
    cppTemplate: node_path_1.default.join(projectRoot, 'templates', 'cpp-template.cpp'),
    pythonTemplate: node_path_1.default.join(projectRoot, 'templates', 'python-template.py'),
    notesRoot: node_path_1.default.join(projectRoot, 'notes'),
    problemNotesRoot: node_path_1.default.join(projectRoot, 'notes', 'problems'),
};
function getProblemNotePath(slug) {
    return node_path_1.default.join(exports.paths.problemNotesRoot, `${slug}.md`);
}
