import { Request, Response, NextFunction } from 'express';
import svc from '../services/UserService';

type IdParams = { id: string };

class UserController {
    async createUser(req: Request, res: Response, next: NextFunction) {
        try {
            res.json(await svc.create());
        } catch (error) {
            next(error);
        }
    }
    async getUsers(req: Request, res: Response, next: NextFunction) {
        try {
            res.json(await svc.list());
        } catch (error) {
            next(error);
        }
    }
    async getOneUser(
        req: Request<IdParams>,
        res: Response,
        next: NextFunction
    ) {
        try {
            const id = Number(req.params.id);
            res.json(await svc.get(id));
        } catch (error) {
            next(error);
        }
    }
    async deleteUser(
        req: Request<IdParams>,
        res: Response,
        next: NextFunction
    ) {
        try {
            const id = Number(req.params.id);
            res.json(await svc.remove(id));
        } catch (error) {
            next(error);
        }
    }
}

export default new UserController();
