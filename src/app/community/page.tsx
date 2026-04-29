"use client";
import { useEffect, useState } from "react";
import type { CommunityTab } from "@/types";
import { GROUPS, REPORTS } from "@/lib/data";
import { useToast } from "@/lib/toast";
import {
  PageHeader,
  StatCard,
  Tabs,
  TableWrap,
  Th,
  Td,
  Avatar,
  Badge,
  Dropdown,
} from "@/components/ui";
import { fetchPosts, fetchGroups, moderatePost, deletePost } from "@/lib/api";

interface BubblePost {
  _id: string;
  content: string;
  likes?: number;
  author_name?: string;
  group?: string;
  image_url?: string;
  flagged?: boolean;
  "Created Date"?: number;
}
interface BubbleGroup {
  _id: string;
  name: string;
  description?: string;
  category?: string;
  member_count?: number;
  "Created Date"?: number;
}

export default function CommunityPage() {
  const { toast } = useToast();
  const [tab, setTab] = useState<CommunityTab>("groups");
  const [posts, setPosts] = useState<BubblePost[]>([]);
  const [groups, setGroups] = useState<BubbleGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const [p, g] = await Promise.all([fetchPosts(), fetchGroups()]);
        setPosts(p);
        setGroups(g);
      } catch {
        toast("Could not load community data", "error");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  async function handleModerate(postId: string, action: "hide" | "delete") {
    if (action === "delete") {
      if (!confirm("Delete this post permanently?")) return;
      await deletePost(postId);
      setPosts((p) => p.filter((x) => x._id !== postId));
      toast("Post deleted", "error");
    } else {
      await moderatePost(postId, { hidden: true });
      toast("Post hidden from feed", "warning");
    }
  }

  const flaggedPosts = posts.filter((p) => p.flagged);

  return (
    <>
      <PageHeader
        title="Community"
        sub={`${loading ? "…" : groups.length} groups · ${loading ? "…" : posts.length} posts · ${flaggedPosts.length} flagged`}
        action={
          <button
            onClick={() => toast("Create group — calls POST /obj/group")}
            className="bg-gold text-white text-[.79rem] font-semibold rounded-[9px] px-4 py-[7px] border-none cursor-pointer font-sans hover:opacity-85"
          >
            + New Group
          </button>
        }
      />

      <div className="grid grid-cols-4 gap-[13px] mb-5">
        <StatCard
          label="Total Groups"
          value={loading ? "…" : groups.length.toString()}
          delta="All community groups"
          deltaUp
          icon="👥"
          iconBg="#E8F2EC"
        />
        <StatCard
          label="Total Posts"
          value={loading ? "…" : posts.length.toString()}
          delta="All posts"
          deltaUp
          icon="📝"
          iconBg="#F5EDD8"
        />
        <StatCard
          label="Flagged Posts"
          value={flaggedPosts.length.toString()}
          delta={flaggedPosts.length > 0 ? "Needs review" : "None flagged"}
          deltaUp={flaggedPosts.length === 0}
          icon="🚩"
          iconBg="#F5E8E2"
        />
        <StatCard
          label="Pending Reports"
          value={REPORTS.filter(
            (r) => r.status === "pending",
          ).length.toString()}
          delta="Awaiting action"
          icon="⚠️"
          iconBg="#F5E8E2"
        />
      </div>

      <Tabs
        tabs={[
          { id: "groups", label: "Groups" },
          { id: "posts", label: "Posts" },
          { id: "reports", label: "Reports" },
        ]}
        active={tab}
        onChange={setTab}
      />

      {/* GROUPS */}
      {tab === "groups" && (
        <TableWrap>
          <div className="px-4 py-2.5 border-b border-cream">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search groups…"
              className="text-[.78rem] bg-cream border border-cream-dark rounded-[7px] px-3 py-1.5 outline-none w-64 font-sans"
            />
          </div>
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-cream-dark">
                <Th>Group</Th>
                <Th>Category</Th>
                <Th>Members</Th>
                <Th>Created</Th>
                <Th>Actions</Th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-8 text-ink-soft text-[.78rem]"
                  >
                    Loading groups from Bubble…
                  </td>
                </tr>
              ) : (
                groups
                  .filter((g) =>
                    g.name?.toLowerCase().includes(search.toLowerCase()),
                  )
                  .map((g) => (
                    <tr
                      key={g._id}
                      className="border-b border-cream hover:bg-[#FDFAF6] last:border-0"
                    >
                      <Td>
                        <div className="font-semibold text-ink text-[.79rem]">
                          {g.name}
                        </div>
                        {/* <div className="text-[.63rem] text-ink-soft">
                          {g.description ?? g._id.slice(0, 14)}
                        </div> */}
                      </Td>
                      <Td>
                        <Badge variant="active">
                          {g.category ?? "General"}
                        </Badge>
                      </Td>
                      <Td className="text-ink-soft font-semibold">
                        {g.member_count?.toLocaleString() ?? "0"}
                      </Td>
                      <Td className="text-ink-soft">
                        {g["Created Date"]
                          ? new Date(g["Created Date"]).toLocaleDateString()
                          : "—"}
                      </Td>
                      <Td>
                        <Dropdown
                          items={[
                            {
                              label: "📋 View Group",
                              onClick: () => toast("Navigate to group detail"),
                            },
                            {
                              label: "✉ Message Members",
                              onClick: () =>
                                toast("Broadcast feature — coming soon"),
                            },
                            {
                              label: "🗑 Delete Group",
                              onClick: () =>
                                toast(
                                  "Delete group — calls DELETE /obj/group/:id",
                                  "error",
                                ),
                              danger: true,
                            },
                          ]}
                        />
                      </Td>
                    </tr>
                  ))
              )}
            </tbody>
          </table>
        </TableWrap>
      )}

      {/* POSTS */}
      {tab === "posts" && (
        <div className="flex flex-col gap-3">
          {loading ? (
            <div className="bg-ivory rounded-xl border border-cream-dark p-6 text-center text-ink-soft text-[.78rem]">
              Loading posts from Bubble…
            </div>
          ) : posts.length === 0 ? (
            <div className="bg-ivory rounded-xl border border-cream-dark p-6 text-center text-ink-soft text-[.78rem]">
              No posts found
            </div>
          ) : (
            posts.map((post) => (
              <div
                key={post._id}
                className={`bg-ivory border rounded-xl p-4 ${post.flagged ? "border-[#E8C8C0]" : "border-cream-dark"}`}
              >
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#E8D4A0] flex items-center justify-center text-[.7rem] font-bold text-[#8A5C20] flex-shrink-0">
                    {(post.author_name ?? "U").slice(0, 2).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[.8rem] text-ink">
                        {post.author_name ?? "Community Member"}
                      </span>
                      {post.flagged && (
                        <span className="text-[.62rem] font-bold bg-[#FDECEA] text-rust px-1.5 py-0.5 rounded-full">
                          ⚑ Flagged
                        </span>
                      )}
                    </div>
                    <div className="text-[.63rem] text-ink-soft">
                      {post["Created Date"]
                        ? new Date(post["Created Date"]).toLocaleString()
                        : "—"}
                      {post.group && ` · Group: ${post.group.slice(0, 12)}`}
                    </div>
                  </div>
                  <Dropdown
                    items={[
                      {
                        label: "👁 Hide Post",
                        onClick: () => handleModerate(post._id, "hide"),
                      },
                      {
                        label: "✓ Approve",
                        onClick: () => toast("Post approved", "success"),
                      },
                      {
                        label: "🗑 Delete Post",
                        onClick: () => handleModerate(post._id, "delete"),
                        danger: true,
                      },
                    ]}
                  />
                </div>
                <p className="text-[.78rem] text-ink-mid leading-[1.4] mb-2 ml-11">
                  {post.content}
                </p>
                {post.image_url && (
                  <div className="ml-11 text-[.63rem] text-ink-soft">
                    📎 Image attached
                  </div>
                )}
                <div className="flex gap-4 ml-11 mt-1">
                  <span className="text-[.63rem] text-ink-soft">
                    ❤ {post.likes ?? 0}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* REPORTS — static for now */}
      {tab === "reports" && (
        <div className="flex flex-col gap-3">
          {REPORTS.map((report) => (
            <div
              key={report.id}
              className="bg-ivory border border-cream-dark rounded-xl p-4"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <div className="font-semibold text-[.82rem] text-ink">
                    {report.contentTitle}
                  </div>
                  <div className="text-[.63rem] text-ink-soft mt-0.5">
                    {report.group} · {report.date}
                  </div>
                </div>
                <Badge
                  variant={
                    report.reasonStyle === "rust"
                      ? "postpartum"
                      : report.reasonStyle === "gold"
                        ? "ttc"
                        : "active"
                  }
                >
                  {report.reason}
                </Badge>
              </div>
              <p className="text-[.73rem] text-ink-mid italic mb-3">
                {report.contentPreview}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar
                    initials={report.reporterInitials}
                    color={report.reporterBg}
                    size={22}
                  />
                  <span className="text-[.68rem] text-ink-soft">
                    {report.reporterName} · {report.reporterCount}
                  </span>
                </div>
                {report.status !== "resolved" && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => toast("Post hidden", "warning")}
                      className="text-[.7rem] font-semibold border border-cream-dark text-ink-mid rounded-[7px] px-3 py-1 bg-transparent hover:bg-cream cursor-pointer font-sans"
                    >
                      Hide Content
                    </button>
                    <button
                      onClick={() => toast("Report dismissed", "success")}
                      className="text-[.7rem] font-semibold bg-gold text-white rounded-[7px] px-3 py-1 border-none cursor-pointer font-sans"
                    >
                      Dismiss
                    </button>
                    <button
                      onClick={() => toast("User warned", "error")}
                      className="text-[.7rem] font-semibold bg-rust text-white rounded-[7px] px-3 py-1 border-none cursor-pointer font-sans"
                    >
                      Warn User
                    </button>
                  </div>
                )}
                {report.status === "resolved" && (
                  <Badge variant="active">
                    Resolved · {report.dismissedWith}
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
