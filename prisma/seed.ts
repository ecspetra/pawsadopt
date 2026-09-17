import 'dotenv/config'
import type { Prisma } from '../src/generated/prisma/client.ts'
import { PrismaClient } from '../src/generated/prisma/client.ts'
import { PrismaPg } from '@prisma/adapter-pg'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })

const prisma = new PrismaClient({
    adapter,
    log:
        process.env.NODE_ENV === 'development'
            ? ['query', 'error', 'warn']
            : ['error'],
})

const userId = '6c8d9335-0d9d-47bc-a21e-cd52e540868a'

const animals: Prisma.AnimalCreateManyInput[] = [
    {
        name: 'Whiskers',
        dateOfBirth: new Date('2022-05-01'),
        type: 'Cat',
        color: 'Black',
        location: 'Vancouver',
        preferableFood: ['fish', 'chicken'],
        friendlyWithAnimals: ['Cat', 'Dog'],
        friendlyWithGroups: ['People'],
        description: 'Friendly and calm cat.',
        isNeuteredOrSprayed: true,
        isPlayful: true,
        createdBy: userId,
    },
    {
        name: 'Rex',
        dateOfBirth: new Date('2020-11-12'),
        type: 'Dog',
        color: 'Brown',
        location: 'Vancouver',
        preferableFood: ['dry food'],
        friendlyWithAnimals: ['Dog'],
        friendlyWithGroups: ['People', 'Children'],
        description: 'Energetic and loyal.',
        isNeuteredOrSprayed: true,
        isPlayful: true,
        createdBy: userId,
    },
    {
        name: 'Thumper',
        dateOfBirth: new Date('2023-02-20'),
        type: 'Rabbit',
        color: 'White',
        location: 'Burnaby',
        preferableFood: ['carrots', 'hay'],
        friendlyWithAnimals: ['Rabbit'],
        friendlyWithGroups: ['Children'],
        description: 'Shy but gentle.',
        isNeuteredOrSprayed: false,
        isPlayful: false,
        createdBy: userId,
    },
    {
        name: 'Peanut',
        dateOfBirth: new Date('2024-06-05'),
        type: 'Hamster',
        color: 'Golden',
        location: 'Richmond',
        preferableFood: ['seeds'],
        friendlyWithAnimals: [],
        friendlyWithGroups: ['Children'],
        description: 'Small and active at night.',
        isNeuteredOrSprayed: false,
        isPlayful: true,
        createdBy: userId,
    },
    {
        name: 'Sky',
        dateOfBirth: new Date('2021-09-30'),
        type: 'Bird',
        color: 'Blue',
        location: 'Richmond',
        preferableFood: ['seeds', 'fruit'],
        friendlyWithAnimals: ['Bird'],
        friendlyWithGroups: ['People'],
        description: 'Talkative and curious.',
        isNeuteredOrSprayed: false,
        isPlayful: true,
        createdBy: userId,
    },
]

const main = async () => {
    for (const animal of animals) {
        await prisma.animal.create({
            data: animal,
        })
    }
}

main()
    .catch((error) => {
        console.error(error)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
