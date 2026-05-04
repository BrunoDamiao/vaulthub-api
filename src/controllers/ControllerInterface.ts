import { FastifyRequest, FastifyReply } from 'fastify'

export interface ControllerInterface {
    handle(req: FastifyRequest, res: FastifyReply): Promise<void>
}