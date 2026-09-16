import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient({
    log:
        process.env.NODE_ENV === 'development'
            ? ['query', 'error', 'warn']
            : ['error']
})

const connectDB = async () => {
    try {
        await prisma.$connect()
        console.log('Database connected')
    } catch (error) {
        console.log(`Database connection error ${error.message}`)
    }
}

const disconnectDB = async () => {
    await prisma.$disconnect()
}

export { connectDB, disconnectDB, prisma }
