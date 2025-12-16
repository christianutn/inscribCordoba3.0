import { plainToInstance } from 'class-transformer';
import { validate, ValidationError } from 'class-validator';
import { Request, Response, NextFunction, RequestHandler } from 'express';

export function validationMiddleware<T extends object>(dtoClass: new () => T): RequestHandler {
    return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        const dto = plainToInstance(dtoClass, req.body);
        const errors: ValidationError[] = await validate(dto);

        if (errors.length > 0) {
            const formattedErrors = errors.map((error) => ({
                property: error.property,
                constraints: error.constraints,
            }));
            res.status(400).json({ errors: formattedErrors });
            return;
        }

        req.body = dto;
        next();
    };
}
