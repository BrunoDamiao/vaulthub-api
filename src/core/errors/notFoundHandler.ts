import { FastifyReply, FastifyRequest } from 'fastify';

export const pageNotFound = (
  _request: FastifyRequest,
  reply: FastifyReply
) => {
  
  reply.status(404).send({
    error: {
      code: 'NOT_FOUND_ERROR',
      message: 'Rota não encontrada',
    },
  });
  
}


/*
import { FastifyReply, FastifyRequest } from 'fastify';

export function createNotFoundHandler(
  message: string = 'Rota não encontrada'
) {
  return (_request: FastifyRequest, reply: FastifyReply) => {
    reply.status(404).send({
      error: {
        code: 'NOT_FOUND',
        message,
      },
    });
  };
}


*/
/*
function notFoundHandler(_request: FastifyRequest, reply: FastifyReply) => {
  reply.status(404).send({
    error: {
      code: 'NOT_FOUND',
      message: 'Rota não encontrada',
    },
  });
});
*/