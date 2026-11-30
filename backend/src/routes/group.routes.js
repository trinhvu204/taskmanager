const router = require("express").Router();
const ctrl = require("../controlers/GroupController");
const auth = require("../middlewares/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Groups
 *   description: Group management APIs
 */

/**
 * @swagger
 * /api/groups:
 *   post:
 *     summary: Create new group
 *     tags: [Groups]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Backend Team
 *     responses:
 *       201:
 *         description: Group created
 */
router.post("/", auth, ctrl.create);

/**
 * @swagger
 * /api/groups/my:
 *   get:
 *     summary: Get my groups
 *     tags: [Groups]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user's groups
 */
router.get("/my", auth, ctrl.myGroups);

/**
 * @swagger
 * /api/groups/{groupId}:
 *   get:
 *     summary: Get group detail
 *     tags: [Groups]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: groupId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Group detail
 *       404:
 *         description: Group not found
 */
router.get("/:groupId", auth, ctrl.detail);

/**
 * @swagger
 * /api/groups/{groupId}/users:
 *   post:
 *     summary: Add member to group
 *     tags: [Groups]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: groupId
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
 *               - userId
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 64a123abc456
 *     responses:
 *       200:
 *         description: User added to group
 */
router.post("/:groupId/users", auth, ctrl.addMember);

/**
 * @swagger
 * /api/groups/{groupId}/users:
 *   delete:
 *     summary: Remove member from group
 *     tags: [Groups]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: groupId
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
 *               - userId
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 64a123abc456
 *     responses:
 *       200:
 *         description: User removed from group
 */
router.delete("/:groupId/users", auth, ctrl.removeMember);

/**
 * @swagger
 * /api/groups/{groupId}:
 *   delete:
 *     summary: Delete group
 *     tags: [Groups]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: groupId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Group deleted
 */
router.delete("/:groupId", auth, ctrl.delete);

module.exports = router;
