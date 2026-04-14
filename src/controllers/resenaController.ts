import { Request, Response } from "express";
import { createResena, deleteResena, getAllResenas, getResenaByOfertaId } from "../services/resenaService";
import { IResena } from "../models/resenaModel";
import { logger } from "../config";

export const createResenaController = async (req: Request<{}, {}, Partial<IResena>>, res: Response): Promise<void> => {
    try {
        const creada = await createResena(req.body);
        res.status(201).json(creada);
    } catch (error) {
        logger.error(error, 'Error creando resena');
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

export const deleteResenaController = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
    try {
        const eliminada = await deleteResena(req.params.id);
        res.status(200).json(eliminada);
    } catch (error) {
        logger.error(error, 'Error eliminando resena');
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

export const getAllResenasController = async (req: Request, res: Response): Promise<void> => {
    try {
        const resenas = await getAllResenas();
        res.status(200).json(resenas);
    } catch (error) {
        logger.error(error, 'Error obteniendo resenas');
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

export const getResenaByOfertaIdController = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
    try {
        const resena = await getResenaByOfertaId(req.params.id);
        res.status(200).json(resena);
    } catch (error) {
        logger.error(error, 'Error obteniendo resena');
        res.status(500).json({ message: 'Internal Server Error' });
    }
}