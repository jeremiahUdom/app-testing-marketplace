import Footer from "@/features/navigations/components/footer";
import Navbar from "@/features/navigations/components/navbar";

const CampaignsLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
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

export default CampaignsLayout