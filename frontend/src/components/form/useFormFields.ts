import { type FieldValues, useFormContext } from 'react-hook-form'
import { createFieldProps } from './fieldProps.ts'

export const useFormFields = <T extends FieldValues>() =>
    createFieldProps(useFormContext<T>())
