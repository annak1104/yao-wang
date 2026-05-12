import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { isAdminMetadata } from "@/lib/admin-auth";

export const metadata = {
  title: "Адмінпанель | Yao Wang",
  description: "Клієнтська панель керування контентом для Yao Wang."
};

function AccessDenied() {
  return (
    <main className="grid min-h-screen place-items-center bg-rice px-4 text-ink dark:bg-background dark:text-foreground">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-4xl font-semibold text-pine dark:text-cream">
          Access denied
        </h1>
        <p className="mt-3 text-muted-foreground">
          Your account does not have access to the admin dashboard.
        </p>
      </div>
    </main>
  );
}

export default async function AdminPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const user = await currentUser();

  if (!isAdminMetadata(user?.publicMetadata)) {
    return <AccessDenied />;
  }

  return <AdminDashboard />;
}
