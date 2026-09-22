import { prisma } from '../config/db.ts'
import type { Request, Response } from 'express'
import { AnswerAdoptionRequestInput } from '@cat-shelter/shared'

const answerAdoptionRequest = async (
    req: Request<{ id: string; requestId: string }>,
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

export { answerAdoptionRequest }
