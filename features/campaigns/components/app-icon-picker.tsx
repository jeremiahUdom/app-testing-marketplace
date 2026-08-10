"use client"
import React, { useState } from 'react'
import { FormField } from './form-field'
import Image from 'next/image'
import { ImageIcon } from 'lucide-react'
import { UploadButton } from './uploadthing'
import { ClientUploadedFileData } from 'uploadthing/types'
import { FieldError } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

type AppIconPickerProps = {
  error?: string
}

const AppIconPicker = ({error}: AppIconPickerProps) => {
  const [appIconUrl, setAppIconUrl] = useState<string | null>(null)
  const [uploadError, setUploadError] = useState<string | null>(null)

  const handleClientUploadComplete = (
    res: ClientUploadedFileData<{
    uploadedBy: string | undefined;
    appIconUrl: string;
  }>[]) => {
    // TODO: rename the app icons being uploaded
    setAppIconUrl(res[0].ufsUrl)
  }

  const handleUploadError = (error: Error) => {
    // TODO: handle the error properly
    console.error(error)
    setUploadError(error.message)
  }

  return (
    <FormField label='App icon' htmlFor='appIconUrl' description='Square image, at least 512x512px. No icon yet? Testers will still see your app name.' error={error}>
      <div className='flex gap-4'>
        {appIconUrl ? (
          <Image 
            src={appIconUrl}
            alt="App icon preview" 
            width={80} 
            height={80} 
            className='rounded-lg' 
          />
        ) : (
          <span className='flex w-14 h-14 border border-dashed border-border rounded-lg items-center justify-center bg-secondary text-muted-foreground'>
            <ImageIcon />
          </span>
        )}

        <UploadButton
          endpoint="appIconUploader"
          onClientUploadComplete={handleClientUploadComplete}
          onUploadError={handleUploadError}
          className='ut-button:text-sm'
        />

        <Input
          type="text"
          id="appIconUrl"
          name='appIconUrl'
          accept="image/*"
          className="hidden"
          value={appIconUrl ?? ""}
        />
      </div> 
      {
        uploadError && <FieldError className="text-xs text-destructive">{uploadError}</FieldError>
      }
    </FormField>
  )
}

export default AppIconPicker