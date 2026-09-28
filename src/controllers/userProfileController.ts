import type { Request, Response } from 'express'
import type { GetCurrentUserAdoptionRequestsQuery } from '../validators/adoptionRequests.ts'
import { findAdoptionRequests } from './adoptionRequestsService.ts'

const getCurrentUserAdoptionRequests = async (req: Request, res: Response) => {
    const query = res.locals.query as GetCurrentUserAdoptionRequestsQuery
    const data = await findAdoptionRequests({ ...query, userId: req.user!.id })
    res.status(200).json({ status: 'success', data })
}

export { getCurrentUserAdoptionRequests }
