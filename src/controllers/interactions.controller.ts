import { app } from '../interactions-container.js';
import { verifyMiddleware } from '../security/middleware.js';
import { Request, Response } from 'express';
import { InteractionRequest } from '../types/discord.types';
import { CommandService } from '../services/commands.service.js';

export class InteractionsController {
    private commandService = new CommandService();
    
    constructor() {
    app.post('/interactions', verifyMiddleware(process.env.PUBLIC_KEY), async (req: Request, res: Response) => {
        try {
            return this.commandService.commandResolver(req, res)
        } catch (error) {
            console.error('Error handling interaction:', error);
            return res.status(500).json({ error: 'Internal server error' });
        }
    });
  }
}