"use client"
import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useActionState } from 'react'
import { createCampaign } from '../actions/post'
import { InfoIcon, Loader2 } from 'lucide-react'
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import InstructionsList from './instructions-list'
import { FormField } from './form-field'
import { useTesterReward } from '../hooks/useTestersReward'
import AppIconPicker from './app-icon-picker'
import { REWARD_PER_TESTER } from '../lib/constants/constants'
import AppDescriptionInput from './app-description-input'

const initialState = {
  success: false,
  message: "",
  errors: {},
}

const Form = () => {
  const [state, formAction, pending] = useActionState(createCampaign, initialState)
  const { testers, setTesters, totalReward } = useTesterReward()

  return (
    <div className='py-16 flex flex-col gap-6'>
      <div>
        <h1 className='text-foreground font-bold text-2xl'>Create a campaign</h1>
        <p className='text-muted-foreground text-sm'>Tell developers what to test</p>
      </div>

      {
        state.message &&
        <Alert className={state.success ? "bg-primary/5" : 'bg-destructive/10'}>
          <InfoIcon className={state.success ? 'stroke-primary' : 'stroke-destructive'} />
          <AlertTitle className={state.success ? 'text-primary' : 'text-destructive'}> {state.success ? "Campaign created successfully" : "Unable to create campaign"}</AlertTitle>
          <AlertDescription className={state.success ? 'text-primary' : 'text-destructive'}>
            {state.message}
          </AlertDescription>
        </Alert>
      }

      <form action={formAction} className='w-full flex flex-col items-start bg-card border border-border p-4 rounded-lg'>
        <FieldGroup className='gap-8 lg:gap-4 mb-8 lg:mb-4'>
          <Field>
            <AppIconPicker error={state.errors?.appIconUrl?.[0]} />
          </Field>

          <Field>
            <FormField label="App name" htmlFor="appName" error={state.errors?.appName?.[0]}>
              <Input type='text' id="appName" name='appName' placeholder="e.g Trackly - Habit Tracker" className='text-sm' /> 
            </FormField>
          </Field>

          <FormField label="Google play test link" htmlFor="googlePlayTestLink" error={state.errors?.googlePlayTestLink?.[0]}>
            <Input type='text' id="googlePlayTestLink" name='googlePlayTestLink' placeholder="https://play.google.com/store/apps/details?id=..." className='text-sm' />
          </FormField>

          <FormField label="Description" htmlFor="description" error={state.errors?.description?.[0]}>
            <AppDescriptionInput />
          </FormField>

          <Field>
            <FieldLabel htmlFor="instructions">Instructions</FieldLabel>
            <FieldDescription className='text-xs text-muted-foreground'>Be specific about what features to test and how long to use the app.</FieldDescription>
            {state.errors?.instructions?.[0] && (
              <FieldError className="text-xs text-destructive">{state.errors.instructions[0]}</FieldError>
            )}
            <InstructionsList />
          </Field>

          <div className='flex flex-col lg:flex-row gap-8 lg:gap-4 justify-between'>
            <Field>
              <FormField label="Testers Needed" htmlFor="testersNeeded" error={state.errors?.testersNeeded?.[0]}>
                <Input 
                  type="number" 
                  id="testersNeeded" 
                  name='testersNeeded'
                  placeholder="How many testers do you need..." 
                  value={testers}
                  onChange={(e) => setTesters(Number(e.target.value))}
                  className='text-sm'
                />
              </FormField>
            </Field>

            <Field>
              <FieldLabel htmlFor="reward">Total reward</FieldLabel>
              <Input 
                type='number' 
                id="totalReward" 
                name='totalReward' 
                value={totalReward} 
                className='text-sm'
                disabled 
              />
              <FieldDescription className='text-xs text-muted-foreground'>{REWARD_PER_TESTER} cr per tester</FieldDescription>
            </Field>
          </div>

          <FormField label="Testing Period(in days)" htmlFor="testingPeriod" error={state.errors?.testingPeriod?.[0]}>
            <Input type='number' id="testingPeriod" name='testingPeriod' placeholder="e.g 14" className='text-sm' />
          </FormField>
        </FieldGroup>

        <Button type='submit' className="flex self-end">
          {pending ? <Loader2 className='h-6 w-6 animate-spin' /> : "Confirm"}
        </Button>
      </form>
    </div>
  )
}

export default Form