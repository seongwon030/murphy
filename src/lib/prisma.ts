import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '@prisma/client';
import 'dotenv/config';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter: new PrismaMariaDb({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 3306,
      user: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      connectionLimit: 20,
      // MySQL 8+ caching_sha2_password: TLS 없이 접속하므로, 서버 재시작으로 인증 캐시가
      // 비면 첫 접속은 RSA 공개키가 필요하다. 없으면 ER_CANNOT_RETRIEVE_RSA_KEY가 pool timeout으로 가려진다.
      allowPublicKeyRetrieval: true,
    }),
    log: ['error'],
  });

// dev 환경에서만 global에 보관
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
