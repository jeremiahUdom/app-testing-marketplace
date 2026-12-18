
import { signInWithGoogle } from "@/features/auth/actions/sign-in-with-google";
import { Button } from "@/components/ui/button";

type GoogleSignupButtonProps = {
  next?: string;
};

const GoogleSignupButton = ({ next }: GoogleSignupButtonProps) => {
  return (
    <form action={signInWithGoogle}>
      {next && <input type="hidden" name="next" value={next} />}
      
      <Button type="submit" variant="secondary" className="h-11 w-full border border-input bg-background text-foreground shadow-sm hover:bg-muted">
        <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M23.49 12.27c0-.82-.07-1.6-.2-2.36H12v4.47h6.47c-.28 1.5-1.13 2.77-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.74z" />
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.11 0-5.75-2.1-6.69-4.92H1.3v3.09C3.26 21.3 7.3 24 12 24z" />
          <path fill="#FBBC05" d="M5.31 14.34A7.2 7.2 0 0 1 4.9 12c0-.81.14-1.6.4-2.34V6.57H1.3A11.98 11.98 0 0 0 0 12c0 1.93.46 3.76 1.3 5.43z" />
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.44-3.44C17.94 1.19 15.24 0 12 0 7.3 0 3.26 2.7 1.3 6.57l4 3.1c.94-2.83 3.58-4.92 6.7-4.92z" />
        </svg>
        Continue with Google
      </Button>
    </form>
  );
};

export default GoogleSignupButton;
