import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react"

type CampaignCreationFeedbackProps = {
  type: "error" | "success" | "warning"
  message: string
}

const CampaignCreationFeedback = ({
  type,
  message,
}: CampaignCreationFeedbackProps) => {

  const config = {
    success: {
      title: "Success",
      icon: CheckCircle2,
      className: "",
    },
    warning: {
      title: "Warning",
      icon: AlertTriangle,
      className: "text-warning",
    },
    error: {
      title: "Error",
      icon: XCircle,
      className: "",
    },
  }

  const { title, icon: Icon, className } = config[type]

  return (
    <div className="fixed right-4 top-16 z-50 w-[calc(100%-2rem)] max-w-sm">
      <Alert
        variant={type === "error" ? "destructive" : "default"}
        className={className}
        role={type === "error" ? "alert" : "status"}
      >
        <Icon />
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription>{message}</AlertDescription>
      </Alert>
    </div>
  )
}

export default CampaignCreationFeedback