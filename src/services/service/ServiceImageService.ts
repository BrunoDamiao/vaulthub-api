// src/services/service/ServiceImageService.ts
import { NotFoundError } from '@/core/errors/customized/NotFoundError';
import { ServiceRepositoryInterface } from '@/entities/Service/ServiceRepositoryInterface';
// Storage MinIO/S3
// import { StorageService } from '@/infrastructure/storage/StorageService';
// Storage ImageKit
import { StorageServiceImageKit as StorageService } from '@/infrastructure/storage/StorageServiceImageKit';

export interface ServiceImageServiceInterface {
  exec(userId: string, serviceId: string, buffer: Buffer, filename: string): Promise<{ imageUrl: string }>;
}

export class ServiceImageService implements ServiceImageServiceInterface {
  private storageService: StorageService;

  constructor(private readonly serviceRepository: ServiceRepositoryInterface) {
    this.storageService = new StorageService();
  }

  async exec(
    userId: string,
    serviceId: string,
    buffer: Buffer,
    filename: string,
  ): Promise<{ imageUrl: string }> {

    // ✅ Valida se serviço existe e pertence ao usuário
    const service = await this.serviceRepository.findById(userId, serviceId);
    if (!service) throw new NotFoundError('Serviço não encontrado');

    // ✅ Remove imagem antiga se existir
    if (service.image) {
      await this.storageService.deleteImage(service.image);
      console.log('## Imagem antiga removida');
    }

    // ✅ Upload nova imagem
    const imageUrl = await this.storageService.uploadImage(buffer, serviceId);

    // ✅ Atualiza URL no banco
    await this.serviceRepository.updateImage(serviceId, imageUrl);

    return { imageUrl };
  }
}