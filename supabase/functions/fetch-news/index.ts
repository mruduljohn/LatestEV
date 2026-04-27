// Supabase Edge Function: fetch-news (v15)
// Google News RSS → Gemini 2.5 Flash with Google Search grounding
// Trigger: pg_cron daily at 6:00 AM IST (0:30 UTC)

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

interface ArticleInsert {
  title: string;
  slug: string;
  summary: string | null;
  content: string | null;
  source_url: string;
  source_name: string;
  image_url: string | null;
  category: string;
  published_at: string | null;
}

// ── Helpers ──

function extractTag(xml: string, tag: string): string {
  const regex = new RegExp(
    `<${tag}[^>]*>(?:<!\\[CDATA\\[)?(.*?)(?:\\]\\]>)?</${tag}>`,
    "s"
  );
  const match = xml.match(regex);
  return match ? match[1].trim() : "";
}

function classifyCategory(title: string, text: string): string {
  const c = `${title} ${text}`.toLowerCase();
  if (
    /launch|unveil|reveal|debut|introduce|new\s+ev|upcoming|price[ds]?\s|starts at/.test(c)
  )
    return "launch";
  if (
    /policy|subsidy|fame|government|regulation|tax|incentive|budget|gst/.test(c)
  )
    return "policy";
  if (
    /battery|charging|technology|innovation|autonomous|software|platform|solid.state/.test(c)
  )
    return "technology";
  return "industry";
}

function stripHtml(html: string): string {
  let text = html
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;/g, " ");
  text = text.replace(/<[^>]*>/g, "");
  return text.replace(/\s+/g, " ").trim();
}

function makeSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80)
    .replace(/-$/, "");
}

// ── Gemini with Google Search Grounding ──

async function generateArticle(
  title: string,
  sourceName: string,
  geminiKey: string
): Promise<{
  summary: string;
  content: string;
  sourceUrl: string | null;
} | null> {
  try {
    const prompt = `You are a professional news editor for LatestEV, an Indian electric vehicle news website.

Find and rewrite this news article as a clean, professional piece:

Title: "${title}"
Source: ${sourceName}

Instructions:
1. Search for this exact article and extract all key information.
2. Write a clean news article in 4-6 paragraphs preserving ALL facts — numbers, prices, specs, quotes, names, dates.
3. Write in a professional, engaging tone for an Indian EV audience.
4. Do NOT include HTML, markdown, or special formatting.
5. Include the direct URL to the original article if found.

Respond in this exact JSON format:
{"summary": "1-2 sentence summary", "content": "Full article with paragraphs separated by double newlines", "source_url": "https://... direct link to original article or null"}`;

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          tools: [{ google_search: {} }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 2048,
          },
        }),
      }
    );

    if (!res.ok) {
      console.error("Gemini API error:", res.status, await res.text());
      return null;
    }

    const data = await res.json();

    // Find the text part (might be among multiple parts)
    const parts = data?.candidates?.[0]?.content?.parts ?? [];
    let text = "";
    for (const part of parts) {
      if (part.text) {
        text = part.text;
        break;
      }
    }

    // Extract source URL from grounding metadata if available
    let groundedUrl: string | null = null;
    const chunks =
      data?.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    for (const chunk of chunks) {
      const uri = chunk?.web?.uri;
      if (uri && uri.startsWith("http")) {
        groundedUrl = uri;
        break;
      }
    }

    // Parse JSON from text (may have markdown code fences)
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    const parsed = JSON.parse(jsonMatch[0]);
    if (parsed.summary && parsed.content) {
      return {
        summary: parsed.summary.slice(0, 500),
        content: parsed.content.slice(0, 10000),
        sourceUrl: parsed.source_url || groundedUrl,
      };
    }
    return null;
  } catch (e) {
    console.error("Gemini error:", e);
    return null;
  }
}

// ── Main ──

Deno.serve(async (_req) => {
  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const geminiKey = Deno.env.get("GEMINI_API_KEY") ?? "";
    if (!geminiKey) {
      return new Response(
        JSON.stringify({ error: "GEMINI_API_KEY not set" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    // Fetch Google News RSS
    const rssUrl =
      "https://news.google.com/rss/search?q=electric+vehicle+India+EV&hl=en-IN&gl=IN&ceid=IN:en";
    const rssRes = await fetch(rssUrl);
    const xml = await rssRes.text();
    const items = xml.split("<item>").slice(1, 4);

    const articles: ArticleInsert[] = [];

    for (const item of items) {
      const rawTitle = stripHtml(extractTag(item, "title"));
      const pubDate = extractTag(item, "pubDate");
      const sourceMatch = item.match(
        /<source[^>]*url="([^"]+)"[^>]*>(.*?)<\/source>/
      );
      const sourceName = sourceMatch ? stripHtml(sourceMatch[2]) : "News";
      if (!rawTitle) continue;
      const title = rawTitle.replace(/ - [^-]+$/, "").trim();

      // Check if article already exists (by title similarity)
      const { data: existing } = await supabase
        .from("articles")
        .select("id")
        .ilike("title", `%${title.slice(0, 40)}%`)
        .maybeSingle();
      if (existing) continue;

      // Generate article via Gemini with Google Search
      const result = await generateArticle(title, sourceName, geminiKey);

      if (result) {
        const slug =
          makeSlug(title) + "-" + Date.now().toString(36).slice(-4);

        articles.push({
          title,
          slug,
          summary: result.summary,
          content: result.content,
          source_url:
            result.sourceUrl ||
            `https://news.google.com/search?q=${encodeURIComponent(title)}`,
          source_name: sourceName,
          image_url: null,
          category: classifyCategory(title, result.content),
          published_at: pubDate ? new Date(pubDate).toISOString() : null,
        });
      }

      // Delay between Gemini calls
      await new Promise((r) => setTimeout(r, 30000));
    }

    let inserted = 0;
    for (const article of articles) {
      const { error } = await supabase.from("articles").insert(article);
      if (!error) inserted++;
    }

    return new Response(
      JSON.stringify({
        message: "Success",
        found: items.length,
        processed: articles.length,
        inserted,
      }),
      { headers: { "Content-Type": "application/json" } }
    );
  } catch (e) {
    console.error("Error:", e);
    return new Response(JSON.stringify({ error: String(e) }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});
