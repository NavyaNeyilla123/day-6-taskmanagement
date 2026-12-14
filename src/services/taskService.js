
const repo = require("../repositories/taskRepository");
const statuses = ["Open", "In Progress", "Completed", "Blocked"];
const priorities = ["Low", "Medium", "High"];
exports.getAllTasks = () => repo.getAllTasks();
exports.getTaskById = async (id) => {
    if (!Number.isInteger(Number(id)) || Number(id) <= 0)
        throw { status: 400, message: "Invalid ID" };

    const task = await repo.getTaskById(id);
    if (!task) throw { status: 404, message: "Task not found" };
    return task;
};
exports.createTask = (data) => {
    const title = typeof data.title === "string" ? data.title.trim() : "";
    if (!title || title.length > 255)
        throw { status: 400, message: "Invalid title" };
    if (data.status && !statuses.includes(data.status))
        throw { status: 400, message: "Invalid status" };
    if (data.priority && !priorities.includes(data.priority))
        throw { status: 400, message: "Invalid priority" };
    return repo.createTask({
        title,
        description: data.description || null,
        status: data.status || "Open",
        priority: data.priority || "Medium"
    });
};
exports.updateTask = async (id, data) => {
    await exports.getTaskById(id);
    const allowed = ["title", "description", "status", "priority"];
    if (!Object.keys(data).length || Object.keys(data).some(k => !allowed.includes(k)))
        throw { status: 400, message: "Invalid update fields" };
    if ("title" in data) {
        if (typeof data.title !== "string" || !data.title.trim() || data.title.trim().length > 255)
            throw { status: 400, message: "Invalid title" };
        data.title = data.title.trim();
    }
    if (data.status && !statuses.includes(data.status))
        throw { status: 400, message: "Invalid status" };

    if (data.priority && !priorities.includes(data.priority))
        throw { status: 400, message: "Invalid priority" };

    return repo.updateTask(id, data);
};
exports.deleteTask = async (id) => {
    await exports.getTaskById(id);
    return repo.deleteTask(id);
};
