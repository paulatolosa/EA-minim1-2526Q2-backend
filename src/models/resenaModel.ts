import { Schema, model, Types } from 'mongoose';


/**
 * @openapi
 * components:
 *   schemas:
 *     QualityAttribute:
 *       type: object
 *       required:
 *         - label
 *         - value
 *       properties:
 *         label:
 *           type: string
 *           enum: [Communication, Professionalism, Collaboration]
 *           example: 'Communication'
 *         value:
 *           type: number
 *           minimum: 1
 *           maximum: 5
 *           example: 5
 *     Resena:
 *       type: object
 *       required:
 *         - autorResena
 *         - associatedOferta
 *         - qualityAttributes
 *       properties:
 *         _id:
 *           type: string
 *           description: ID autogenerado de MongoDB
 *           example: '64f1a2b3c4d5e6f7a8b9c0d1'
 *         autorResena:
 *           type: string
 *           description: ID del usuario autor de la reseña
 *           example: '64f1a2b3c4d5e6f7a8b9c0d1'
 *         associatedOferta:
 *           type: string
 *           description: ID de la oferta (referència a Oferta)
 *           example: '64f1a2b3c4d5e6f7a8b9c0d2'
 *         message:
 *           type: string
 *           description: Mensaje de la reseña
 *           example: 'Esta oferta es muy buena'
 *         qualityAttributes:
 *           type: array
 *           example: [
 *             { "label": "Communication", "value": 5 },
 *             { "label": "Professionalism", "value": 5 },
 *             { "label": "Collaboration", "value": 5 }
 *           ]
 *           items:
 *             $ref: '#/components/schemas/QualityAttribute'
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Fecha de creación
 *           example: '2022-01-01T00:00:00.000Z'
 */
export interface IResena {
    autorResena: Types.ObjectId,
    associatedOferta: Types.ObjectId,
    message?: String,
    createdAt: Date
    qualityAttributes: IQualityAttributes[]
}

export const qualAttLabels = ['Communication', 'Professionalism', 'Collaboration'] as const;
export const qualAttValues = [1, 2, 3, 4, 5] as const;

export interface IQualityAttributes {
    label: (typeof qualAttLabels)[number],
    value: (typeof qualAttValues)[number]
}

const qualityAttributesSchema = new Schema<IQualityAttributes>({
    label: {
        type: String,
        enum: qualAttLabels,
        required: true
    },
    value: {
        type: Number,
        enum: qualAttValues,
        required: true
    }
});

const resenaSchema = new Schema<IResena>({
    autorResena: {
        type: Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },
    associatedOferta: {
        type: Schema.Types.ObjectId,
        ref: 'Oferta',
        required: true
    },
    message: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    qualityAttributes: {
        type: [qualityAttributesSchema],
        required: true,
        validate: {
            validator: (v: IQualityAttributes[]) => v.length === 3,
            message: 'A review must specify all 3 quality attributes.'
        }
    }
});

export const Resena = model<IResena>('Resena', resenaSchema);





