/**
 * AppError - Class base , todas as outras herdam
 */ 
export class AppError extends Error {
    public readonly statusCode: number;
    public readonly code: string;
    public readonly details?: unknown;
    
    constructor(
        message: string, 
        code: string,
        statusCode: number = 500,
        details?: unknown
    ){
        super(message);

        this.name = this.constructor.name;
        this.code = code;
        this.statusCode = statusCode;
        this.details = details;
        
        // Adicione isso para melhorar o debug:
        Error.captureStackTrace(this, this.constructor);
    }
}