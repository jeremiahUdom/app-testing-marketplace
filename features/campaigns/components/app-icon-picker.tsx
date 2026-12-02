
import { Button } from "@/components/ui/button"
import { ImageIcon, Upload, X } from "lucide-react"
import Image from "next/image"
import React from "react"

type AppIconPickerProps = {
  iconPreview: string | null
  existingIconUrl?: string | null
  fileInputRef: React.RefObject<HTMLInputElement | null>
  selectIcon: (event: React.ChangeEvent<HTMLInputElement>) => void
  removeIcon: () => void
}

const AppIconPicker = ({
  iconPreview,
  existingIconUrl = null,
  fileInputRef,
  selectIcon,
  removeIcon,
}: AppIconPickerProps) => {
  const displayedIcon = iconPreview ?? existingIconUrl

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/40">
        {displayedIcon ? (
          <Image
            src={displayedIcon}
            alt="App icon preview"
            width={80}
            height={80}
            unoptimized
            className="size-full object-cover"
          />
        ) : (
          <ImageIcon
            className="size-6 text-muted-foreground"
            aria-hidden="true"
          />
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <input
          ref={fileInputRef}
          id="appIcon"
          type="file"
          accept="image/*"
          onChange={selectIcon}
          className="sr-only"
        />

        <Button
          type="button"
          variant="outline"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload data-icon="inline-start" aria-hidden="true" />
          {displayedIcon ? "Replace image" : "Select image"}
        </Button>

        {displayedIcon && (
          <Button type="button" variant="ghost" onClick={removeIcon}>
            <X data-icon="inline-start" aria-hidden="true" />
            Remove
          </Button>
        )}
      </div>
    </div>
  )
}

export default AppIconPicker
