import { MenuIcon } from 'lucide-react'

type Props = {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const MobileMenuButton = ({
  setIsOpen,
}: Props) => {
  return (
    <button
      type="button"
      onClick={() => setIsOpen((prev) => !prev)}
      className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-primary-hover"
    >
      <MenuIcon className="h-6 w-6 text-foreground" />
    </button>
  )
}

export default MobileMenuButton