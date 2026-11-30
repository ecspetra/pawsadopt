import type { ReactNode } from 'react'
import type { AdoptionRequest } from '../../lib/types.ts'
import Title from '../../components/ui/Title.tsx'
import Avatar from '../../components/ui/Avatar.tsx'

interface ApplicantHeadingProps {
    request: Pick<AdoptionRequest, 'userFirstName' | 'userLastName'>
    children?: ReactNode
}

const ApplicantHeading = ({
    request: { userFirstName, userLastName },
    children,
}: ApplicantHeadingProps) => (
    <div className="flex min-w-0 items-center gap-3">
        <Avatar firstName={userFirstName} lastName={userLastName} />
        <div className="min-w-0">
            <Title titleVariant="h3" className="truncate">
                {userFirstName} {userLastName}
            </Title>
            {children}
        </div>
    </div>
)

export default ApplicantHeading
