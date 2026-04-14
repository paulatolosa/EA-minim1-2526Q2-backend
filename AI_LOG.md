**Model IA: Gemini 3 Flash**

**Prompt 1:** 
he creat el model resenaModel.ts que servira per gestionar resenyes relacionades amb les ofertes (empreses), he creat una interficie principal i una secundaria (artribut de la principal) on alla es gestiona el label per el tipus de resenya i el valor de la resenya, aquets valors estan definits com a constants, crec que de moment es correcte l'enfoc?

**Resposta 1:**
M'ha comentat que a la interfície principal faltava declarar el camp qualityAttributes com a vector i no com a objecte únic

qualityAttributes: IQualityAttributes --> qualityAttributes: IQualityAttributes[]

**Prompt 2:**
digam si la implementacio de resena esta ben palentejat, i aixi per poder mirar-ho al swagger. no em generis codi, nomes parlam per aqui 

**Resposta 2:**
Un parell de coses a tenir en compte abans de mirar el Swagger:

Autor de la ressenya: Com t'he comentat abans, recorda que l'autorResena està a la interfície però no l'has posat a la part de l'esquema (resenaSchema). Això vol dir que, encara que l'enviïs pel Swagger, el MongoDB no el guardarà i no el veuràs quan facis el GET.
Refresa el Swagger: Un cop hagis fet el npm run build i el servidor s'hagi reiniciat (veig que tens el npm start executable), només has de recarregar la pàgina de la documentació.

**Solucio implementada a mà:**
models/resenaModel.ts: afegit al schema
    autorResena: {
        type: Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },


**Prompt 3:**
en el swagger al endpoint POST /resenas, al exemple value surt:
{
  "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
  "associatedOferta": "64f1a2b3c4d5e6f7a8b9c0d2",
  "message": "Esta oferta es muy buena",
  "createdAt": "2022-01-01T00:00:00.000Z"
}

també s'ha de demanar per tots els tipus de qualityAtributes doncs la seva puntuacio, entens?
es a dir que et surti els atributs de qualitat definits a a la interficie i que et demani una puntuacio per cada un. Explicam perque no surt, no generis codi

**Resposta 3:**
El motiu pel qual no surt l'exemple complet al Swagger és aquest:

1. Falta la propietat en la definició: Dins d'aquell bloc @openapi d'schemas: Resena, només has definit les propietats _id, associatedOferta, message i createdAt. Swagger només mostra el que tu llisteis explícitament allà.
2. L'array d'atributs no hi és: Hauries d'afegir el camp qualityAttributes dins de la llista de properties del Swagger, indicant que és de tipus array i descrivint què conté cada element (el label i el value).
3. Autor: El mateix passa amb l'autorResena. Fins que no el posis a la llista de properties d'aquell comentari inicial, Swagger no sabrà que existeix ni te'l demanarà.

**Solucio 3 implementada per la IA:**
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
 *           enum: [Communication, Professionalism, Collaboration, Respect, Punctuality]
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
 *           items:
 *             $ref: '#/components/schemas/QualityAttribute'
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Fecha de creación
 *           example: '2022-01-01T00:00:00.000Z'
 */
 
 **Incoherències respecte la solució de la IA:** --> Només mostrar un atribut de qualitat en l'exemple
 **Adaptat per a mà:** --> Afegir tots els atributs de qualitat en l'exemple
 *         qualityAttributes:
 *           type: array
 *           example: [
 *             { "label": "Communication", "value": 5 },
 *             { "label": "Professionalism", "value": 5 },
 *             { "label": "Collaboration", "value": 5 }
 *           ]

**Prompt 4:**
o vull que l'exemple sempre demani tots els atributs entens?, no es que nomes demani valorar o el atribut communications o profesionalism o el que sigui. vulñl que tinguis que valorar comunications i profesionalism i collaboration , entens? aixo es problema de com esta palntejat el model?

**Solucio 4 implementada per la IA:**
models/resenaModel.ts: afegit al schema, per validar que es demanin els 3 atributs de qualitat:
        validate: {
            validator: (v: IQualityAttributes[]) => v.length === 3,
            message: 'A review must specify all 3 quality attributes.'
        }


** Prompt 5:**
m'agradaria que implementesis dades de proves al fitxer database.ts per a el model resena i per les seves funcions de crear resena, delete resena i get resenas aixi veur el seu funcionament al swagger

**Resposta 5:**
        const resenasData: Partial<IResena>[] = [
            {
                autorResena: createdUsers[2]._id,
                associatedOferta: createdOfertas[0]._id,
                message: 'Excellent professional communication.',
                qualityAttributes: [
                    { label: 'Communication', value: 5 },
                    { label: 'Professionalism', value: 5 },
                    { label: 'Collaboration', value: 4 }
                ]
            }
        ];

        