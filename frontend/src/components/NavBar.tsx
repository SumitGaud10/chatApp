import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  LogOut,
  MessageCircle,
  MoreVertical,
  Search,
  Settings,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { authClient } from "../lib/auth-client";
import type { Chat, ChatsResponse } from "../types";
import { $fetch } from "../api";

const SettingsDialog = lazy(() => import("./SettingsDialog"));

const getChatLabel = (chat: Chat) =>
  chat.title?.trim() || (chat.isGroup ? "Group chat" : "Direct chat");

function NavBar() {
  const navigate = useNavigate();
  const { data: session } = authClient.useSession();
  const [search, setSearch] = useState("");
  const [chats, setChats] = useState<ChatsResponse>([]);
  const [isLoadingChats, setIsLoadingChats] = useState(true);
  const [chatsError, setChatsError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadChats = async () => {
      try {
        const { data, error } = await $fetch("/chat", {
          signal: controller.signal,
        });

        if (controller.signal.aborted) return;
        if (error) {
          setChatsError(
            error.message || "Unable to load chats. Please try again.",
          );
          return;
        }

        setChats(data ?? []);
      } catch (error) {
        if (controller.signal.aborted) return;
        setChatsError(
          error instanceof Error
            ? error.message
            : "Unable to load chats. Please try again.",
        );
      } finally {
        if (!controller.signal.aborted) setIsLoadingChats(false);
      }
    };

    void loadChats();

    return () => {
      controller.abort();
    };
  }, []);

  const normalizedSearch = search.trim().toLowerCase();
  const filteredChats = chats.filter((chat) => {
    if (!normalizedSearch) return true;
    return [chat.title, chat._id, ...chat.members].some((value) =>
      value?.toLowerCase().includes(normalizedSearch),
    );
  });

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const handleLogout = async () => {
    setLogoutError("");

    try {
      const { error } = await authClient.signOut();
      if (error) {
        setLogoutError(error.message || "Unable to log out. Please try again.");
        return;
      }

      navigate("/auth/login", { replace: true });
    } catch {
      setLogoutError("Unable to log out. Please try again.");
    }
  };

  const userName = session?.user.name || "Your account";
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <aside className="flex h-full min-h-0 w-72 shrink-0 flex-col overflow-hidden border-r bg-background">
      <header className="flex shrink-0 items-center justify-between border-b px-4 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <MessageCircle aria-hidden="true" className="size-5" />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold">Chats</h1>
            <p className="text-xs text-muted-foreground">Your conversations</p>
          </div>
        </div>

        <div className="relative" ref={menuRef}>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Open account menu"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MoreVertical aria-hidden="true" />
          </Button>

          {menuOpen && (
            <div
              className="absolute right-0 top-full z-10 mt-1 w-48 rounded-lg border bg-popover p-1 text-popover-foreground shadow-md"
              role="menu"
              aria-label="Account options"
            >
              <Button
                type="button"
                variant="ghost"
                className="w-full justify-start"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  setSettingsOpen(true);
                }}
              >
                <Settings aria-hidden="true" />
                Settings
              </Button>
              <div className="my-1 border-t" />
              <Button
                type="button"
                variant="ghost"
                className="w-full justify-start text-destructive hover:text-destructive"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  void handleLogout();
                }}
              >
                <LogOut aria-hidden="true" />
                Log out
              </Button>
            </div>
          )}
        </div>
      </header>

      <div className="shrink-0 px-4 py-4">
        <label htmlFor="chat-search" className="sr-only">
          Search chats
        </label>
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id="chat-search"
            type="search"
            placeholder="Search chats"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-10 pl-9"
          />
        </div>
      </div>

      <section
        className="flex min-h-0 flex-1 flex-col overflow-y-auto px-3"
        aria-label="All chats"
      >
        <h2 className="px-2 pb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          All chats
        </h2>
        {isLoadingChats ? (
          <p className="px-2 py-4 text-sm text-muted-foreground" role="status">
            Loading chats...
          </p>
        ) : chatsError ? (
          <p className="px-2 py-4 text-sm text-destructive" role="alert">
            {chatsError}
          </p>
        ) : filteredChats.length > 0 ? (
          <ul className="flex min-h-0 flex-1 flex-col gap-1">
            {filteredChats.map((chat) => (
              <li
                key={chat._id}
                className="flex min-w-0 items-center gap-3 rounded-lg px-2 py-2"
              >
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                  <MessageCircle aria-hidden="true" className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {getChatLabel(chat)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {chat.isGroup ? "Group chat" : "Direct chat"}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-4 pb-8 text-center">
            <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <MessageCircle aria-hidden="true" className="size-5" />
            </div>
            <p className="text-sm font-medium">
              {normalizedSearch ? "No chats found" : "No chats yet"}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {normalizedSearch
                ? "Try a different search."
                : "Your conversations will appear here."}
            </p>
          </div>
        )}
      </section>

      <footer className="shrink-0 border-t p-3">
        {logoutError && (
          <p className="mb-2 px-1 text-sm text-destructive" role="alert">
            {logoutError}
          </p>
        )}
        <div className="flex items-center gap-3 rounded-lg px-2 py-2">
          <div
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-medium text-secondary-foreground"
          >
            {userInitial}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{userName}</p>
            {session?.user.email && (
              <p className="truncate text-xs text-muted-foreground">
                {session.user.email}
              </p>
            )}
          </div>
        </div>
      </footer>
      {settingsOpen && (
        <Suspense fallback={null}>
          <SettingsDialog
            open={settingsOpen}
            onOpenChange={setSettingsOpen}
            userName={userName}
            userEmail={session?.user.email ?? ""}
          />
        </Suspense>
      )}
    </aside>
  );
}

export default NavBar;
