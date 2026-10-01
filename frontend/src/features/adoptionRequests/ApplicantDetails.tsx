import {
    faEnvelope,
    faLocationDot,
    faPaw,
    faPhone,
} from '@fortawesome/free-solid-svg-icons'
import type { AdoptionListItem } from '../../lib/types.ts'
import Title from '../../components/ui/Title.tsx'
import Avatar from '../../components/ui/Avatar.tsx'
import ExpandableText from '../../components/ui/ExpandableText.tsx'
import ContactItem from './ContactItem.tsx'

type ApplicantDetailsProps = Pick<
    AdoptionListItem,
    | 'userFirstName'
    | 'userLastName'
    | 'userEmail'
    | 'userPhone'
    | 'userAddress'
    | 'hasOtherPets'
    | 'message'
>

// Who applied and how to reach them, with their message to the shelter
const ApplicantDetails = ({
    userFirstName,
    userLastName,
    userEmail,
    userPhone,
    userAddress,
    hasOtherPets,
    message,
}: ApplicantDetailsProps) => (
    <div
        aria-label="Applicant"
        className="flex flex-col gap-2 rounded-2xl bg-light-gray p-4"
    >
        <div className="mb-2 flex items-center gap-2">
            <Avatar firstName={userFirstName} lastName={userLastName} />
            <Title titleVariant="h3" classNames="truncate">
                {userFirstName} {userLastName}
            </Title>
        </div>
        <ContactItem icon={faEnvelope}>
            <a
                href={`mailto:${userEmail}`}
                className="truncate hover:underline"
            >
                {userEmail}
            </a>
        </ContactItem>
        <ContactItem icon={faPhone}>
            <a href={`tel:${userPhone}`} className="hover:underline">
                {userPhone}
            </a>
        </ContactItem>
        <ContactItem icon={faLocationDot}>{userAddress}</ContactItem>
        <ContactItem icon={faPaw}>
            {hasOtherPets ? 'Has other pets' : 'No other pets'}
        </ContactItem>
        {message && (
            <ExpandableText className="mt-6 text-sm text-neutral-500">
                {message}
            </ExpandableText>
        )}
    </div>
)

export default ApplicantDetails
