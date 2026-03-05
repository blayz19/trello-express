import express, {type Response, type Request} from 'express';
import type { Card } from '../types/cards/card.ts';
import type { GetCardsResponse } from '../types/cards/get-cards.response.ts';
import type { CreateCardRequest } from '../types/cards/create-card.request.ts';
import type { IdParams } from '../types/common/id.params.ts';

export const cardsRouter = express.Router();

cardsRouter.get('/', (req: Request<{},{}>, res:Response<GetCardsResponse[]>)=>{
    //TODO: Return cards
});

cardsRouter.get('/:id', (req:Request<IdParams,{}>, res:Response<Card>)=>{
    //TODO: Return card
});

cardsRouter.post('/', (req:Request<{},CreateCardRequest>, res:Response<Card>)=>{
    //TODO: Create
});

cardsRouter.put('/:id', (req:Request<IdParams,Card>, res:Response<Card>)=>{
    //TODO: Update cards
});

cardsRouter.delete('/:id', (req:Request<IdParams>, res:Response<void>)=>{
    //TODO: Delete cards
});