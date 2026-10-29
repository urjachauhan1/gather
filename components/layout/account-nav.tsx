import { getCurrentUser } from "@/lib/dal/auth";
import { AppNav } from "./app-nav";

/**
 * The app nav with the signed-in user's avatar. It reads the session, so the
 * layout renders it inside <Suspense>; everything else in the shell
 * prerenders without waiting for it.
 */
export async function AccountNav() {
  const user = await getCurrentUser();
  return <AppNav user={user && { name: user.displayName, color: user.color }} />;
}
