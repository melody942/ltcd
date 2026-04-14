"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildProblemNoteMarkdown = buildProblemNoteMarkdown;
const promises_1 = __importDefault(require("node:fs/promises"));
const path_1 = require("../utils/path");
const defaultCppTemplate = ['class Solution {', 'public:', '    int solve() {', '        return 0;', '    }', '};'].join('\n');
const defaultPythonTemplate = ['class Solution:', '    def solve(self):', '        return 0'].join('\n');
function applyTemplate(template, variables) {
    return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
        const value = variables[key];
        return value === undefined ? '' : String(value);
    });
}
function normalizeCodeSnippet(code) {
    const normalized = code.trim().replace(/\r\n/g, '\n');
    return normalized || '';
}
function getStarterCode(problem, cppTemplate, pythonTemplate) {
    const starterCode = problem.starterCode;
    return {
        cppCode: normalizeCodeSnippet(starterCode?.cpp ?? cppTemplate) || defaultCppTemplate,
        pythonCode: normalizeCodeSnippet(starterCode?.python ?? pythonTemplate) || defaultPythonTemplate,
    };
}
async function buildProblemNoteMarkdown(problem) {
    const [noteTemplate, cppTemplate, pythonTemplate] = await Promise.all([
        promises_1.default.readFile(path_1.paths.noteTemplate, 'utf-8'),
        promises_1.default.readFile(path_1.paths.cppTemplate, 'utf-8'),
        promises_1.default.readFile(path_1.paths.pythonTemplate, 'utf-8'),
    ]);
    const starterCode = getStarterCode(problem, cppTemplate, pythonTemplate);
    return applyTemplate(noteTemplate, {
        problemId: problem.id,
        slug: problem.slug,
        title: problem.title,
        titleEn: problem.titleEn,
        difficulty: problem.difficulty,
        topic: problem.topic,
        source: problem.source,
        url: problem.url,
        problemContent: problem.problemContent.trim(),
        cppCode: starterCode.cppCode,
        pythonCode: starterCode.pythonCode,
    });
}
