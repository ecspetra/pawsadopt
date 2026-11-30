import type { AdoptionRequest } from '../../lib/types.ts'
import ExpandableText from '../../components/ui/ExpandableText.tsx'
import ApplicantContacts from './ApplicantContacts.tsx'
import ApplicantHeading from './ApplicantHeading.tsx'

const ApplicantDetails = ({ request }: { request: AdoptionRequest }) => (
    <div
        role="group"
        aria-label="Applicant"
        className="flex flex-col gap-2 rounded-2xl bg-light-gray p-4"
    >
        <div className="mb-2">
            <ApplicantHeading request={request} />
        </div>
        <ApplicantContacts request={request} className="flex flex-col gap-2" />
        {request.message && (
            <ExpandableText className="mt-6 text-sm text-neutral-500">
                {request.message}
            </ExpandableText>
        )}
    </div>
)

export default ApplicantDetails
