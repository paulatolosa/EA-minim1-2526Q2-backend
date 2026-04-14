import { IResena, Resena } from "../models/resenaModel";

export const createResena = async (resena: Partial<IResena>): Promise<IResena> => {
    return await new Resena(resena).save();
}

export const deleteResena = async (id: string): Promise<IResena | null> => {
    return await Resena.findByIdAndDelete(id).lean();
}

export const getAllResenas = async () => {
    return await Resena.find().lean();
}

export const getResenaByOfertaId = async (ofertaId: string) => {
    return await Resena.find({ associatedOferta: ofertaId })
        .populate('autorResena', 'nombre email')
        .lean();
}


