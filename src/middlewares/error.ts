import { Request, Response, NextFunction } from 'express';

interface Payload {
    status: 'Internal Server Error' | 'Error';
    message: any;
    stack?: any;
}

const error = (err: any, req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || 500;
    const payload: Payload = {
        status: status === 500 ? 'Internal Server Error' : 'Error',
        message: err.message || 'Something went wrong',
    };
    if (process.env.NODE_ENV !== 'production') {
        payload.stack = err.stack;
    }
    res.status(status).json(payload);
};

export default error;
