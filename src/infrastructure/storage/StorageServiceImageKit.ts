// src/infrastructure/storage/StorageServiceImageKit.ts
import ImageKit from '@imagekit/nodejs';
import { config } from '@/config/env/envConfig';
import sharp from 'sharp';

export class StorageServiceImageKit {
    private client: ImageKit;

    constructor() {
        if (!config.imageKit.privateKey || !config.imageKit.urlEndpoint) {
            throw new Error('ImageKit não configurado. Verifique IMAGEKIT_PRIVATE_KEY e IMAGEKIT_URL_ENDPOINT.');
        }

        this.client = new ImageKit({
            privateKey: config.imageKit.privateKey,
        });
    }

    /**
     * Upload de imagem para ImageKit
     * @param buffer - Buffer do arquivo
     * @param filename - Nome único do arquivo (ex: serviceId)
     * @param folder - Pasta de destino (padrão: 'services')
     * @returns URL pública da imagem
     */
    async uploadImage(
        buffer: Buffer,
        filename: string,
        folder: string = 'services',
    ): Promise<string> {

        // ✅ Processa imagem com sharp
        const processed = await sharp(buffer)
            .resize(200, 200, {
                fit: 'cover',
                position: 'center',
            })
            .webp({ quality: 80 })
            .toBuffer();

        // ✅ Nome seguro do arquivo
        const sanitizedFilename = filename.replace(/[^a-zA-Z0-9-]/g, '-');
        const fileName = `${Date.now()}-${sanitizedFilename}.webp`;

        // ✅ Upload para ImageKit
        const response = await this.client.upload({
            file: processed,
            fileName,
            folder,
            useUniqueFileName: false, // ← controlamos o nome nós mesmos
        });

        // ✅ Retorna URL pública
        return response.url;
    }

    /**
     * Remove imagem do ImageKit
     * @param imageUrl - URL completa da imagem
     */
    async deleteImage(imageUrl: string): Promise<void> {
        // ✅ Extrai o nome do arquivo da URL
        const fileName = imageUrl.split('/').pop();
        if (!fileName) return;

        // ✅ Busca o fileId pelo nome do arquivo na pasta services
        const searchResponse = await this.client.listFiles({
            name: fileName,
            limit: 1,
        });

        if (!searchResponse || searchResponse.length === 0) return;

        const fileId = searchResponse[0].fileId;

        // ✅ Deleta pelo fileId
        await this.client.deleteFile(fileId);
    }
}