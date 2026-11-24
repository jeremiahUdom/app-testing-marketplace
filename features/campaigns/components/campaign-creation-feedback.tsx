import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react"

type CampaignCreationFeedbackProps = {
  feedbackType: "error" | "success" | "warning"
  feedbackMessage: string
}

const CampaignCreationFeedback = ({
  feedbackType,
  feedbackMessage,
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

  const { title, icon: Icon, className } = config[feedbackType]

  return (
    <div className="fixed right-4 top-16 z-50 w-[calc(100%-2rem)] max-w-sm">
      <Alert
        variant={feedbackType === "error" ? "destructive" : "default"}
        className={className}
        role={feedbackType === "error" ? "alert" : "status"}
      >
        <Icon />
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription>{feedbackMessage}</AlertDescription>
      </Alert>
    </div>
  )
}

export default CampaignCreationFeedback