// src/infrastructure/storage/createBucket.ts

import {
  S3Client,
  CreateBucketCommand,
  PutBucketPolicyCommand,
  HeadBucketCommand,
} from '@aws-sdk/client-s3';
import { config } from '@/config/env/envConfig';

async function createBucket() {
  const client = new S3Client({
    endpoint: config.storage.endpoint,
    region: config.storage.region,
    credentials: {
      accessKeyId: config.storage.accessKey,
      secretAccessKey: config.storage.secretKey,
    },
    forcePathStyle: true,
  });

  const bucket = config.storage.bucket;

  try {
    // 🔍 Verifica se bucket existe
    await client.send(new HeadBucketCommand({ Bucket: bucket }));
    console.log(`ℹ️ Bucket "${bucket}" já existe.`);
  } catch (error: any) {
    if (error?.$metadata?.httpStatusCode === 404) {
      console.log(`🪣 Criando bucket "${bucket}"...`);

      await client.send(
        new CreateBucketCommand({
          Bucket: bucket,
        })
      );

      console.log(`✅ Bucket "${bucket}" criado.`);
    } else {
      throw error;
    }
  }

  // 🔐 Sempre garante política pública
  await client.send(
    new PutBucketPolicyCommand({
      Bucket: bucket,
      Policy: JSON.stringify({
        Version: '2012-10-17',
        Statement: [
          {
            Effect: 'Allow',
            Principal: '*',
            Action: ['s3:GetObject'],
            Resource: [`arn:aws:s3:::${bucket}/*`],
          },
        ],
      }),
    })
  );

  console.log(`🔓 Política pública garantida.`);
}

createBucket().catch((err) => {
  console.error('❌ Erro ao configurar bucket:', err);
  process.exit(1);
});
