const service = require("../services/taskService");
exports.getAllTasks = async (req, res, next) => {
    try {
        res.status(200).json(await service.getAllTasks());
    } catch (err) {
        next(err);
    }
};
exports.getTaskById = async (req, res, next) => {
    try {
        res.status(200).json(await service.getTaskById(req.params.id));
    } catch (err) {
        next(err);
    }
};
exports.createTask = async (req, res, next) => {
    try {
        res.status(201).json(await service.createTask(req.body));
    } catch (err) {
        next(err);
    }
};
exports.updateTask = async (req, res, next) => {
    try {
        res.status(200).json(
            await service.updateTask(req.params.id, req.body)
        );
    } catch (err) {
        next(err);
    }
};
exports.deleteTask = async (req, res, next) => {
    try {
        await service.deleteTask(req.params.id);
        res.status(204).end();
    } catch (err) {
        next(err);
    }
};
