"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notesRouter = void 0;
const express_1 = require("express");
const problemNoteService_1 = require("../services/problemNoteService");
const notesRouter = (0, express_1.Router)();
exports.notesRouter = notesRouter;
notesRouter.get('/:id', async (request, response, next) => {
    try {
        const problemId = Number(request.params.id);
        const note = await (0, problemNoteService_1.getOrCreateProblemNote)(problemId);
        response.json(note);
    }
    catch (error) {
        next(error);
    }
});
notesRouter.put('/:id', async (request, response, next) => {
    try {
        const problemId = Number(request.params.id);
        const note = await (0, problemNoteService_1.saveProblemNote)(problemId, request.body);
        response.json(note);
    }
    catch (error) {
        next(error);
    }
});
