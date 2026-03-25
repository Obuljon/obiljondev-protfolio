import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Yangi versiyada eksport qilish usuli
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
