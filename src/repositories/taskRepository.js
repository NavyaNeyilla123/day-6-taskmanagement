
const db = require("../config/database");

exports.getAllTasks = async () => {
    const [rows] = await db.query("SELECT * FROM tasks");
    return rows;
};

exports.getTaskById = async (id) => {
    const [rows] = await db.query(
        "SELECT * FROM tasks WHERE id = ?", [id]
    );
    return rows[0];
};

exports.createTask = async (task) => {
    const { title, description, status, priority } = task;

    const [result] = await db.query(
        "INSERT INTO tasks (title, description, status, priority) VALUES (?, ?, ?, ?)",
        [title, description, status, priority]
    );

    return exports.getTaskById(result.insertId);
};

exports.updateTask = async (id, task) => {
    const fields = Object.keys(task);
    const values = Object.values(task);

    const [result] = await db.query(
        `UPDATE tasks SET ${fields.map(field => `${field} = ?`).join(", ")} WHERE id = ?`,
        [...values, id]
    );

    return result.affectedRows ? exports.getTaskById(id) : null;
};

exports.deleteTask = async (id) => {
    const [result] = await db.query(
        "DELETE FROM tasks WHERE id = ?", [id]
    );
    return result.affectedRows > 0;
};
