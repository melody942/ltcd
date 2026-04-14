"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.listHot100Problems = listHot100Problems;
exports.getProblemById = getProblemById;
const promises_1 = __importDefault(require("node:fs/promises"));
const path_1 = require("../utils/path");
const topicLabelMap = {
    Array: '数组',
    Backtracking: '回溯',
    'Binary Search': '二分查找',
    'Binary Search Tree': '二叉搜索树',
    'Binary Tree': '二叉树',
    'Bit Manipulation': '位运算',
    'Breadth-First Search': '广度优先搜索',
    'Bucket Sort': '桶排序',
    Combinatorics: '组合数学',
    Counting: '计数',
    'Data Stream': '数据流',
    'Depth-First Search': '深度优先搜索',
    Design: '设计',
    'Divide and Conquer': '分治',
    'Doubly-Linked List': '双向链表',
    'Dynamic Programming': '动态规划',
    Graph: '图',
    Greedy: '贪心',
    'Hash Table': '哈希表',
    'Heap (Priority Queue)': '堆（优先队列）',
    'Linked List': '链表',
    Math: '数学',
    Matrix: '矩阵',
    Memoization: '记忆化搜索',
    'Merge Sort': '归并排序',
    'Monotonic Queue': '单调队列',
    'Monotonic Stack': '单调栈',
    'Prefix Sum': '前缀和',
    Queue: '队列',
    Quickselect: '快速选择',
    Recursion: '递归',
    Simulation: '模拟',
    'Sliding Window': '滑动窗口',
    Sorting: '排序',
    Stack: '栈',
    String: '字符串',
    'Topological Sort': '拓扑排序',
    Tree: '树',
    Trie: '字典树',
    'Two Pointers': '双指针',
    'Union Find': '并查集',
};
function decodeHtmlEntities(value) {
    return value
        .replace(/&nbsp;|\u00a0/g, ' ')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&amp;/g, '&');
}
function formatInlineHtml(value) {
    return decodeHtmlEntities(value)
        .replace(/<\/?strong[^>]*>/g, '**')
        .replace(/<\/?b[^>]*>/g, '**')
        .replace(/<\/?em[^>]*>/g, '*')
        .replace(/<\/?i[^>]*>/g, '*')
        .replace(/<code[^>]*>/g, '`')
        .replace(/<\/code>/g, '`')
        .replace(/<sup[^>]*>(.*?)<\/sup>/g, '^$1')
        .replace(/<sub[^>]*>(.*?)<\/sub>/g, '_$1')
        .replace(/<span[^>]*>/g, '')
        .replace(/<\/span>/g, '')
        .replace(/<a[^>]*href=["']([^"']+)["'][^>]*>(.*?)<\/a>/g, '[$2]($1)')
        .replace(/<img[^>]*alt=["']([^"']*)["'][^>]*>/g, (_match, alt) => (alt ? `[图片：${alt}]` : '[图片]'))
        .replace(/<img[^>]*>/g, '[图片]')
        .replace(/<br\s*\/?>/g, '\n')
        .replace(/<[^>]+>/g, '');
}
function formatProblemContent(problemContent) {
    const normalized = problemContent.replace(/\r\n/g, '\n');
    const withCodeBlocks = normalized.replace(/<pre[^>]*>([\s\S]*?)<\/pre>/g, (_match, code) => {
        const text = formatInlineHtml(code).trim();
        return `\n\n\`\`\`text\n${text}\n\`\`\`\n\n`;
    });
    const withLists = withCodeBlocks
        .replace(/<li[^>]*>([\s\S]*?)<\/li>/g, (_match, item) => `- ${formatInlineHtml(item).trim()}\n`)
        .replace(/<\/?ul[^>]*>/g, '\n')
        .replace(/<\/?ol[^>]*>/g, '\n');
    const withParagraphs = withLists
        .replace(/<p[^>]*>/g, '')
        .replace(/<\/p>/g, '\n\n')
        .replace(/<div[^>]*>/g, '')
        .replace(/<\/div>/g, '\n\n');
    return formatInlineHtml(withParagraphs)
        .replace(/\n{3,}/g, '\n\n')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/\n[ \t]+/g, '\n')
        .trim();
}
function localizeTopic(topic) {
    return topic
        .split('/')
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item) => topicLabelMap[item] ?? item)
        .join(' / ');
}
function normalizeProblem(problem) {
    return {
        ...problem,
        topic: localizeTopic(problem.topic),
        problemContent: formatProblemContent(problem.problemContent),
    };
}
async function listHot100Problems() {
    const raw = await promises_1.default.readFile(path_1.paths.hot100Data, 'utf-8');
    const problems = JSON.parse(raw);
    return problems.map(normalizeProblem);
}
async function getProblemById(problemId) {
    const problems = await listHot100Problems();
    return problems.find((problem) => problem.id === problemId) ?? null;
}
