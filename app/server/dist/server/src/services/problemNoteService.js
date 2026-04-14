"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOrCreateProblemNote = getOrCreateProblemNote;
exports.saveProblemNote = saveProblemNote;
const promises_1 = __importDefault(require("node:fs/promises"));
const gray_matter_1 = __importDefault(require("gray-matter"));
const problemCatalogService_1 = require("./problemCatalogService");
const templateService_1 = require("./templateService");
const path_1 = require("../utils/path");
async function ensureProblemNotesRoot() {
    await promises_1.default.mkdir(path_1.paths.problemNotesRoot, { recursive: true });
}
function toProblemNote(filePath, markdown) {
    const parsed = (0, gray_matter_1.default)(markdown);
    return {
        frontmatter: parsed.data,
        content: parsed.content.trim(),
        filePath,
        exists: true,
    };
}
async function getOrCreateProblemNote(problemId) {
    const problem = await (0, problemCatalogService_1.getProblemById)(problemId);
    if (!problem) {
        throw new Error(`未找到题目：${problemId}`);
    }
    await ensureProblemNotesRoot();
    const filePath = (0, path_1.getProblemNotePath)(problem.slug);
    try {
        const markdown = await promises_1.default.readFile(filePath, 'utf-8');
        return toProblemNote(filePath, markdown);
    }
    catch (error) {
        const markdown = await (0, templateService_1.buildProblemNoteMarkdown)(problem);
        await promises_1.default.writeFile(filePath, markdown, 'utf-8');
        return toProblemNote(filePath, markdown);
    }
}
async function saveProblemNote(problemId, input) {
    const problem = await (0, problemCatalogService_1.getProblemById)(problemId);
    if (!problem) {
        throw new Error(`未找到题目：${problemId}`);
    }
    await ensureProblemNotesRoot();
    const filePath = (0, path_1.getProblemNotePath)(problem.slug);
    const markdown = gray_matter_1.default.stringify(input.content.trim(), input.frontmatter);
    await promises_1.default.writeFile(filePath, markdown, 'utf-8');
    return toProblemNote(filePath, markdown);
}
