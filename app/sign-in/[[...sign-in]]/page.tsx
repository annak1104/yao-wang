import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-rice px-4 py-10 dark:bg-background">
      <SignIn
        path="/sign-in"
        routing="path"
        fallbackRedirectUrl="/admin"
        transferable={false}
        withSignUp={false}
      />
    </main>
  );
}
