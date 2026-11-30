const router = require("express").Router();
const ctrl = require("../controlers/TaskController");

/**
 * @swagger
 * tags:
 *   name: Tasks
 *   description: Task management APIs
 */

/**
 * @swagger
 * /api/tasks:
 *   post:
 *     summary: Create new task
 *     tags: [Tasks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - reporterId
 *               - groupId
 *             properties:
 *               title:
 *                 type: string
 *                 example: Implement login
 *               description:
 *                 type: string
 *                 example: JWT authentication
 *               assigneeId:
 *                 type: string
 *                 example: 64abc123
 *               reporterId:
 *                 type: string
 *                 example: 64abc456
 *               groupId:
 *                 type: string
 *                 example: 64group789
 *               priority:
 *                 type: string
 *                 example: HIGH
 *     responses:
 *       200:
 *         description: Task created
 */
router.post("/", ctrl.create);

/**
 * @swagger
 * /api/tasks:
 *   get:
 *     summary: Get all tasks
 *     tags: [Tasks]
 *     responses:
 *       200:
 *         description: List of tasks
 */
router.get("/", ctrl.getAll);

/**
 * @swagger
 * /api/tasks/{id}:
 *   put:
 *     summary: Update task information
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Update UI
 *               description:
 *                 type: string
 *               assigneeId:
 *                 type: string
 *               priority:
 *                 type: string
 *                 example: MEDIUM
 *     responses:
 *       200:
 *         description: Task updated
 */
router.put("/:id", ctrl.update);

/**
 * @swagger
 * /api/tasks/{id}/status:
 *   patch:
 *     summary: Update task status (move task)
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 example: DONE
 *     responses:
 *       200:
 *         description: Task status updated
 */
router.patch("/:id/status", ctrl.move);

/**
 * @swagger
 * /api/tasks/{id}:
 *   delete:
 *     summary: Delete task
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task deleted
 */
router.delete("/:id", ctrl.remove);

module.exports = router;
