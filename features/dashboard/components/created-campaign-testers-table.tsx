
"use client"

import { useState, useEffect, useRef } from "react"
import { Check, Copy, Download, FileSpreadsheet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type CampaignMember = {
  user_id: string
  email: string
  joined_at: string
  participation_status: "joined" | "completed" | "left"
}

type CreatedCampaignTestersTableProps = {
  members: CampaignMember[]
}

const CreatedCampaignTestersTable = ({
  members,
}: CreatedCampaignTestersTableProps) => {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null)
  const copyTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  const copyEmail = async (email: string) => {
    await navigator.clipboard.writeText(email)

    setCopiedEmail(email)

    if (copyTimeout.current) {
      clearTimeout(copyTimeout.current)
    }

    copyTimeout.current = setTimeout(() => {
      setCopiedEmail(null)
      copyTimeout.current = null
    }, 2000)
  }

  useEffect(() => {
    return () => {
      if (copyTimeout.current) {
        clearTimeout(copyTimeout.current)
      }
    }
  }, [])

  const downloadCsv = (filename: string, rows: string[][]) => {
    const escapeCsvValue = (value: string) =>
      `"${value.replace(/"/g, '""')}"`

    const csvContent = rows
      .map((row) => row.map(escapeCsvValue).join(","))
      .join("\r\n")

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")

    link.href = url
    link.download = filename
    link.click()

    URL.revokeObjectURL(url)
  }

  const exportEmails = () => {
    const rows = members.map((member) => [member.email])

    downloadCsv("campaign-tester-emails.csv", rows)
  }

  const exportAllData = () => {
    const rows = [
      ["Email", "Joined Date", "Status"],
      ...members.map((member) => [
        member.email,
        new Date(member.joined_at).toLocaleDateString("en-GB"),
        member.participation_status,
      ]),
    ]

    downloadCsv("campaign-testers.csv", rows)
  }

  return (
    <div>
      <div className="mb-4 flex justify-end gap-2">
        <Button
          size="sm"
          onClick={exportEmails}
          disabled={members.length === 0}
        >
          <Download className="mr-2 size-4" />
          Export emails
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" size="sm" disabled={members.length === 0} />}>
            <FileSpreadsheet className="mr-2 size-4" />
            More exports
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={exportAllData}>
              Export all data
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Email</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {members.map((member) => (
              <TableRow key={member.user_id} className="group">
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span>{member.email}</span>

                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-7 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
                      onClick={() => copyEmail(member.email)}
                      aria-label={`Copy ${member.email}`}
                      title="Copy email"
                    >
                      {copiedEmail === member.email ? (
                        <Check className="size-4 text-success" />
                      ) : (
                        <Copy className="size-4" />
                      )}
                    </Button>
                  </div>
                </TableCell>

                <TableCell>
                  {new Date(member.joined_at).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </TableCell>

                <TableCell>
                  <Badge
                    variant={
                      member.participation_status === "joined"
                        ? "default"
                        : member.participation_status === "completed"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {member.participation_status === "completed"
                      ? "Completed"
                      : member.participation_status === "joined"
                        ? "Joined"
                        : "Left"}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default CreatedCampaignTestersTable
