// src/controllers/service/ServiceImageController.ts
import { FastifyRequest, FastifyReply } from 'fastify';
import { ServiceRepository } from '@/repositories/ServiceRepository';
import { BadRequestError } from '@/core/errors/customized/BadRequestError';
import { ServiceImageService, ServiceImageServiceInterface } from '@/services/service/ServiceImageService';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export class ServiceImageController {
  private service: ServiceImageServiceInterface;

  constructor(service?: ServiceImageServiceInterface) {
    this.service = service || new ServiceImageService(new ServiceRepository());
  }

  handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
    const userId = req.user.sub;
    const { id } = req.params as { id: string };

    // ✅ Pega arquivo do multipart
    const data = await req.file(); // <- **pegando imagem do multipart**
    if (!data) throw new BadRequestError('Nenhum arquivo enviado');

    // ✅ Valida tipo de arquivo
    if (!ALLOWED_TYPES.includes(data.mimetype)) {
      throw new BadRequestError('Tipo de arquivo inválido. Use: jpeg, png, webp ou gif');
    }

    // ✅ Converte para buffer
    const buffer = await data.toBuffer();

    // ✅ Valida tamanho image
    if (buffer.length > MAX_SIZE) {
      throw new BadRequestError('Arquivo muito grande. Máximo: 5MB');
    }

    const result = await this.service.exec(
      userId,
      id,
      buffer,
      data.filename,
    );

    return res.status(200).send({ data: result });
  };
}