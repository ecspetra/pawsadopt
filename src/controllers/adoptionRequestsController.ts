import { prisma } from '../config/db.ts'
import type { Request, Response } from 'express'
import type {
    AdoptionRequestInput,
    AnswerAdoptionRequestInput,
} from '../validators/adoptionRequests.ts'

const answerAdoptionRequest = async (
    req: Request<{ requestId: string }>,
    res: Response,
) => {
    const { status, reviewNote } = res.locals.body as AnswerAdoptionRequestInput

    const requestId = req.params.requestId
    const userId = req.user!.id

    const adoptionRequest = await prisma.adoptionListItem.update({
        where: { id: requestId },
        data: {
            status: status,
            reviewNote: reviewNote,
            reviewedBy: userId,
        },
    })

    res.status(200).json({
        status: 'success',
        data: {
            status: adoptionRequest.status,
            reviewNote: adoptionRequest.reviewNote,
        },
    })
}

const editAdoptionRequest = async (
    req: Request<{ requestId: string }>,
    res: Response,
) => {
    const {
        userFirstName,
        userLastName,
        userEmail,
        userPhone,
        userAddress,
        hasOtherPets,
        message,
    } = res.locals.body as AdoptionRequestInput

    const requestId = req.params.requestId
    const userId = req.user!.id

    const adoptionRequest = await prisma.adoptionListItem.update({
        where: { id: requestId, userId: userId, status: 'Pending' },
        data: {
            userFirstName: userFirstName,
            userLastName: userLastName,
            userEmail: userEmail,
            userPhone: userPhone,
            userAddress: userAddress,
            hasOtherPets: hasOtherPets,
            message: message,
        },
    })

    res.status(200).json({
        status: 'success',
        data: {
            adoptionRequest,
        },
    })
}

const deleteAdoptionRequest = async (
    req: Request<{ requestId: string }>,
    res: Response,
) => {
    const userId = req.user!.id
    const requestId = req.params.requestId

    const deletedRequest = await prisma.adoptionListItem.delete({
        where: {
            id: requestId,
            userId: userId,
            status: 'Pending',
        },
    })

    res.status(200).json({
        status: 'success',
        data: {
            deletedRequest,
        },
    })
}

export { answerAdoptionRequest, editAdoptionRequest, deleteAdoptionRequest }
