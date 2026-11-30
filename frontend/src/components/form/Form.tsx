import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn.ts'

const Form = ({ className, ...props }: ComponentProps<'form'>) => (
    <form
        noValidate
        className={cn('flex flex-col gap-4', className)}
        {...props}
    />
)

export default Form
