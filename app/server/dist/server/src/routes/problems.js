"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.problemsRouter = void 0;
const express_1 = require("express");
const problemCatalogService_1 = require("../services/problemCatalogService");
const problemsRouter = (0, express_1.Router)();
exports.problemsRouter = problemsRouter;
problemsRouter.get('/', async (_request, response, next) => {
    try {
        const problems = await (0, problemCatalogService_1.listHot100Problems)();
        response.json({ problems });
    }
    catch (error) {
        next(error);
    }
});
