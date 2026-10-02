import AdoptionRequestCard from './AdoptionRequestCard.tsx'
import AdminAdoptionRequestCard from './AdminAdoptionRequestCard.tsx'

export type AdoptionRequestView = 'admin' | 'owner'

export const adoptionRequestCards = {
    admin: AdminAdoptionRequestCard,
    owner: AdoptionRequestCard,
} satisfies Record<AdoptionRequestView, unknown>
