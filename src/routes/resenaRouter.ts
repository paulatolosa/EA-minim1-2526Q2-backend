import { Router } from "express";
import { createResenaController, deleteResenaController, getAllResenasController, getResenaByOfertaIdController } from "../controllers/resenaController";

const resenaRouter = Router();

/**
 * @openapi
 * tags:
 *   name: Resenas
 *   description: API per a la gestió de ressenyes.
 */
/**
 * @openapi
 * /api/resenas:
 *   post:
 *     summary: Crear una nueva reseña
 *     tags: [Resenas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Resena'
 *     responses:
 *       201:
 *         description: Reseña creada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Resena'
 */
resenaRouter.post('/', createResenaController);

/**
 * @openapi
 * /api/resenas/{id}:
 *   delete:
 *     summary: Eliminar una reseña por ID
 *     tags: [Resenas]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Reseña eliminada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Resena'
 */
resenaRouter.delete('/:id', deleteResenaController);

/**
 * @openapi
 * /api/resenas:
 *   get:
 *     summary: Obtener todas las reseñas
 *     tags: [Resenas]
 *     responses:
 *       200:
 *         description: Lista de reseñas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Resena'
 */
resenaRouter.get('/', getAllResenasController);

/**
 * @openapi
 * /api/resenas/oferta/{id}:
 *   get:
 *     summary: Obtener todas las reseñas de una oferta
 *     tags: [Resenas]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de reseñas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Resena'
 */
resenaRouter.get('/oferta/:id', getResenaByOfertaIdController);

export default resenaRouter;
