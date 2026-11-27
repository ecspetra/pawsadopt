import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../generated/prisma/client.ts'
import { env } from './env.ts'

export const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: env.databaseUrl }),
    log: env.isDevelopment ? ['query', 'error', 'warn'] : ['error'],
})

/** Opens the connection eagerly; failures are logged and Prisma retries on the next query. */
export const connectDB = async (): Promise<void> => {
    try {
        await prisma.$connect()
        console.log('Database connected')
    } catch (error) {
        console.error('Database connection error:', error)
    }
}

export const disconnectDB = (): Promise<void> => prisma.$disconnect()
