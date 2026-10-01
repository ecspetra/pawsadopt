interface ProfileStatProps {
    label: string
    value: number | undefined
}

const ProfileStat = ({ label, value }: ProfileStatProps) => (
    <p className="flex flex-1 flex-col items-center gap-1 text-sm font-medium uppercase tracking-wide text-blue">
        {label}
        <span className="text-3xl font-semibold normal-case tracking-normal text-text-primary">
            {value ?? '—'}
        </span>
    </p>
)

export default ProfileStat
