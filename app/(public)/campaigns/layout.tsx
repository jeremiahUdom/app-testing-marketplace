import Footer from "@/components/layout/Footer"
import Navbar from "@/components/layout/Navbar"

export default function CampaignsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-1 flex-col">
      <Navbar />
      <div className="flex flex-1 px-5 sm:px-6">
        {children}
      </div>
      <Footer />
    </div>
  )
}
