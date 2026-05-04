import { S3Client, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { Upload } from '@aws-sdk/lib-storage';
import { config } from '@/config/env/envConfig';
import sharp from 'sharp';

export class StorageService {
    private client: S3Client;

    constructor() {
        this.client = new S3Client({
        endpoint: config.storage.endpoint,
        region: config.storage.region,
        credentials: {
            accessKeyId: config.storage.accessKey,
            secretAccessKey: config.storage.secretKey,
        },
        forcePathStyle: true,  // ← obrigatório para MinIO
        });
    }

    /**
     * Upload de imagem para MinIO/S3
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
            fit: 'cover',       // ← corta mantendo proporção
            position: 'center', // ← centraliza o corte
        })
        .webp({ quality: 80 })  // ← converte para webp
        .toBuffer();

        // ✅ Key segura (timestamp + filename sanitizado + .webp fixo)
        const sanitizedFilename = filename.replace(/[^a-zA-Z0-9-]/g, '-');
        const key = `${folder}/${Date.now()}-${sanitizedFilename}.webp`;

        // ✅ Upload para MinIO/S3
        await new Upload({
        client: this.client,
        params: {
            Bucket: config.storage.bucket,
            Key: key,
            Body: processed,
            ContentType: 'image/webp',
        },
        }).done();

        // ✅ Retorna URL pública
        return `${config.storage.urlPublic}/${config.storage.bucket}/${key}`;
    }

    /**
     * Remove imagem do MinIO/S3
     * @param imageUrl - URL completa da imagem
     */
    async deleteImage(imageUrl: string): Promise<void> {
        const key = imageUrl.split(`${config.storage.bucket}/`)[1];

        if (!key) return;

        await this.client.send(new DeleteObjectCommand({
            Bucket: config.storage.bucket,
            Key: key,
        }));
    }
}