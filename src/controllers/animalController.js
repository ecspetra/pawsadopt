import { prisma } from '../config/db.js'

const addAnimal = async (req, res) => {
    const body = req.body

    const { name, dateOfBirth, type, color, location, preferableFood, friendlyWithAnimals, friendlyWithGroups, description, isNeuteredOrSprayed, isPlayfull } = body

    const animal = await prisma.animal.create({
        data: {
            name: name,
            dateOfBirth: dateOfBirth,
            type: type,
            color: color,
            location : location,
            preferableFood: preferableFood,
            friendlyWithAnimals: friendlyWithAnimals,
            friendlyWithGroups: friendlyWithGroups,
            description: description,
            isNeuteredOrSprayed: isNeuteredOrSprayed,
            isPlayfull: isPlayfull,
            createdBy: user.id,
        }
    })

    res.status(200).json({
        status: 'success',
        data: {
            animal: {
                name: animal.name,
                dateOfBirth: animal.dateOfBirth,
                type: animal.type,
                color: animal.color,
                location : animal.location,
                preferableFood: animal.preferableFood,
                friendlyWithAnimals: animal.friendlyWithAnimals,
                friendlyWithGroups: animal.friendlyWithGroups,
                description: animal.description,
                isNeuteredOrSprayed: animal.isNeuteredOrSprayed,
                isPlayfull: animal.isPlayfull,
                createdBy: animal.createdBy,
            }
        }
    })
}

export { addAnimal }
