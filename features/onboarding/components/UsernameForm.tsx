"use client"
import {Button} from '@/components/ui/button'
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { useActionState } from 'react'
import { saveUsername } from '../action/saveUsername'
import { Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input'
import { UsernameFormState } from '../types/UsernameFormState'

const initialState: UsernameFormState = {
  error: "",
  username: "",
  message: "",
}

const UsernameForm = () => {
  const [state, formAction, pending] = useActionState(saveUsername, initialState)

  return (
    <form action={formAction}>
      <Field className='mb-4'>
        <FieldLabel htmlFor="username">Username</FieldLabel>
        <Input id="username" name="username" defaultValue={state.username} type="text" placeholder="Enter your username" />
        <FieldDescription>
          {
            state.message
            ? state.message
            : "3-20 characters, letters, numbers, underscores and cannot start or end with an underscore"
          }
        </FieldDescription>
      </Field>
      <Button type={"submit"} disabled={pending}>
        {pending ? <Loader2 className='h-6 w-6 animate-spin' /> : "Continue"}
      </Button>
    </form>
  )
}

export default UsernameForm