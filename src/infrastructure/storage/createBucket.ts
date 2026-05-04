// src/infrastructure/storage/createBucket.ts
import { S3Client, CreateBucketCommand, PutBucketPolicyCommand } from '@aws-sdk/client-s3';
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

  // Cria bucket
  await client.send(new CreateBucketCommand({
    Bucket: config.storage.bucket,
  }));

  // Define política pública
  await client.send(new PutBucketPolicyCommand({
    Bucket: config.storage.bucket,
    Policy: JSON.stringify({
      Version: '2012-10-17',
      Statement: [{
        Effect: 'Allow',
        Principal: '*',
        Action: ['s3:GetObject'],
        Resource: [`arn:aws:s3:::${config.storage.bucket}/*`],
      }],
    }),
  }));

  console.log(`✅ Bucket "${config.storage.bucket}" criado!`);
}

createBucket().catch(console.error);