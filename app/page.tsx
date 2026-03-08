"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Post = {
  id: number;
  title: string;
  content: string;
  created_at: string;
};

export default function Home() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchPosts = async () => {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("取得エラー:", error);
      return;
    }

    setPosts(data || []);
  };

  const handleSubmit = async () => {
  if (!title || !content) {
    alert("タイトルと本文を入力してください");
    return;
  }

  if (loading) return;

  setLoading(true);

  const { error } = await supabase.from("posts").insert([
    {
      title,
      content,
    },
  ]);

  if (error) {
    console.error("保存エラー:", error);
    alert("保存に失敗しました");
    setLoading(false);
    return;
  }

  setTitle("");
  setContent("");
  await fetchPosts();
  setLoading(false);
};

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <main className="min-h-screen bg-white p-8 text-black">
      <h1 className="mb-6 text-3xl font-bold">ひとこと投稿サイト</h1>

      <div className="mb-6">
        <input
          type="text"
          placeholder="タイトル"
          className="mb-3 w-full border p-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="本文"
          className="mb-3 w-full border p-2"
          rows={5}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button
          className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "保存中..." : "投稿する"}
        </button>
      </div>

      <hr className="my-6" />

      <section>
        <h2 className="mb-4 text-2xl font-semibold">投稿一覧</h2>

        {posts.length === 0 ? (
          <p>まだ投稿はありません。</p>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="mb-3 rounded border p-4">
              <h3 className="font-bold">{post.title}</h3>
              <p className="mb-2">{post.content}</p>
              <p className="text-sm text-gray-500">
                投稿日時: {new Date(post.created_at).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </section>
    </main>
  );
}