import { demoRouteSchema } from '@/docs/schemas/demo.schema';
import { FastifyInstance } from 'fastify';

export async function demoRoutes(app: FastifyInstance) {
  
  app.get('/demo', {
    schema: demoRouteSchema,
  }, (request, reply) => {
    return reply.status(200).send({ message: 'Hello World' })
  })

}