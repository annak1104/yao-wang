import { clerkClient, clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { isAdminMetadata } from "@/lib/admin-auth";

export default clerkMiddleware(async (auth, request) => {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  const client = await clerkClient();
  const user = await client.users.getUser(userId);

  if (!isAdminMetadata(user.publicMetadata)) {
    return new NextResponse("Access denied", { status: 403 });
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*"],
};
