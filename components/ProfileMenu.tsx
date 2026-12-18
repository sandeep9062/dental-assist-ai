"use client";

import * as React from "react";
import {
  CircleHelpIcon,
  LogOutIcon,
  SettingsIcon,
  UserIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ProfileMenuProps {
  /** Optional className applied to the round trigger */
  className?: string;
  /** Display name, used in the menu header and for the initials fallback */
  name?: string;
  /** Email shown in the menu header */
  email?: string;
  /** Profile picture URL. Falls back to initials when missing or broken */
  imageUrl?: string | null;
  /** Called when the user chooses "Sign out" */
  onSignOut?: () => void;
}

function getInitials(name: string) {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "U"
  );
}

/** Round avatar: shows the picture, or gradient initials if there is none. */
function Avatar({
  name,
  imageUrl,
  className,
}: {
  name: string;
  imageUrl?: string | null;
  className?: string;
}) {
  const [failed, setFailed] = React.useState(false);
  const showImage = !!imageUrl && !failed;

  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-green-400 to-blue-500 font-semibold text-white",
        className,
      )}
    >
      {showImage ? (
        // Plain <img> so any avatar host works without next.config domains.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl!}
          alt={name}
          className="size-full object-cover"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
        />
      ) : (
        getInitials(name)
      )}
    </span>
  );
}

/**
 * ProfileMenu - round profile picture that opens an account dropdown.
 */
function ProfileMenu({
  className,
  name = "User",
  email,
  imageUrl,
  onSignOut,
}: ProfileMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Open account menu"
          className={cn(
            "rounded-full ring-2 ring-transparent transition-all",
            "hover:ring-blue-500/30 data-[state=open]:ring-blue-500/50",
            "focus-visible:ring-blue-500/60 focus-visible:outline-none",
            className,
          )}
        >
          <Avatar name={name} imageUrl={imageUrl} className="size-9 text-sm" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="w-64 rounded-xl border-neutral-200 p-1.5 shadow-lg dark:border-neutral-800"
      >
        <DropdownMenuLabel className="flex items-center gap-3 px-2 py-2.5 font-normal">
          <Avatar name={name} imageUrl={imageUrl} className="size-10 text-sm" />
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-semibold text-slate-700 dark:text-slate-200">
              {name}
            </span>
            {email && (
              <span className="truncate text-xs text-neutral-500">{email}</span>
            )}
          </span>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem
            onSelect={() => window.location.href = "/dashboard"}
            className="cursor-pointer gap-2.5 rounded-lg px-2 py-2"
          >
            <UserIcon className="size-4 text-neutral-500" />Dashboard
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={() => (window.location.href = "/profile")}
            className="cursor-pointer gap-2.5 rounded-lg px-2 py-2"
          >
            <UserIcon className="size-4 text-neutral-500" />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={() => (window.location.href = "/settings")}
            className="cursor-pointer gap-2.5 rounded-lg px-2 py-2"
          >
            <SettingsIcon className="size-4 text-neutral-500" />
            Settings
          </DropdownMenuItem>
          <DropdownMenuItem
            onSelect={() => (window.location.href = "/help")}
            className="cursor-pointer gap-2.5 rounded-lg px-2 py-2"
          >
            <CircleHelpIcon className="size-4 text-neutral-500" />
            Help &amp; support
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onSelect={() => onSignOut?.()}
          className="cursor-pointer gap-2.5 rounded-lg px-2 py-2 text-red-600 focus:bg-red-50 focus:text-red-600 dark:text-red-400 dark:focus:bg-red-950/40 dark:focus:text-red-400"
        >
          <LogOutIcon className="size-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default ProfileMenu;
