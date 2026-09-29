import type { FC, ReactNode } from 'react'

interface ContainerProps {
    children: ReactNode
}

const Container: FC<ContainerProps> = ({ children }) => {
    return (
        <div className="max-w-6xl w-full h-full flex-1 flex flex-col mx-auto px-4">
            {children}
        </div>
    )
}

export default Container
