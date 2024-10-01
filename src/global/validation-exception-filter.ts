import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  BadRequestException,
} from '@nestjs/common';
import { Response } from 'express';

@Catch(BadRequestException)
export class ValidationExceptionFilter implements ExceptionFilter {
  catch(exception: BadRequestException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse() as
      | { message: string[]; error: string }
      | any;

    // Check if the exception is a validation error
    if (Array.isArray(exceptionResponse.message)) {
      // Transform the error messages into an object format
      const validationErrors = {};
      exceptionResponse.message.forEach((message) => {
        const field = message.split(' ')[0]; // Extract the field name
        if (!validationErrors[field]) {
          validationErrors[field] = [];
        }
        validationErrors[field].push(message);
      });

      return response.status(status).json({
        statusCode: status,
        message: validationErrors,
        error: exceptionResponse.error || 'Bad Request',
      });
    }

    // If it's a regular exception, just return it
    return response.status(status).json(exceptionResponse);
  }
}
