import type { AdoptionRequest } from '../../lib/types.ts'
import Title from '../../components/ui/Title.tsx'
import Avatar from '../../components/ui/Avatar.tsx'
import ExpandableText from '../../components/ui/ExpandableText.tsx'
import ApplicantContacts from './ApplicantContacts.tsx'

const ApplicantDetails = ({ request }: { request: AdoptionRequest }) => {
    const { userFirstName, userLastName, message } = request

    return (
        <div
            role="group"
            aria-label="Applicant"
            className="flex flex-col gap-2 rounded-2xl bg-light-gray p-4"
        >
            <div className="mb-2 flex items-center gap-2">
                <Avatar firstName={userFirstName} lastName={userLastName} />
                <Title titleVariant="h3" className="truncate">
                    {userFirstName} {userLastName}
                </Title>
            </div>
            <ApplicantContacts
                request={request}
                className="flex flex-col gap-2"
            />
            {message && (
                <ExpandableText className="mt-6 text-sm text-neutral-500">
                    {message}
                </ExpandableText>
            )}
        </div>
    )
}

export default ApplicantDetails
