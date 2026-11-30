import { useEffect, useState } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Container,
    Typography,
} from "@mui/material";
import DOMPurify from "dompurify";
import NavLayout from "../layouts/NavLayout";



const API_BASE_URL = (
  import.meta.env.VITE_BLOG_API_BASE_URL ||
  "https://merchant.xpaylite.com"
).replace(/\/$/, "");

const BLOG_API_KEY = import.meta.env.VITE_BLOG_API_KEY || "";


type BlogArticle = {
    id: number;
    title: string;
    slug: string;
    excerpt?: string | null;
    content?: string | null;
    first_image_url?: string | null;
    images?: string[];
    published_at?: string | null;
    created_at_human?: string | null;
};

type BlogDetailsResponse = {
    success: boolean;
    message?: string;
    data?: BlogArticle | null;
};

export default function BlogDetails() {
    const { slug } = useParams<{ slug: string }>();
    const [blog, setBlog] = useState<BlogArticle | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function loadBlog() {
            if (!slug) {
                setError("Blog article slug is missing.");
                setLoading(false);
                return;
            }

            setLoading(true);
            setError("");

            try {
                if (!BLOG_API_KEY) {
                    throw new Error("Blog API key is missing. Configure VITE_BLOG_API_KEY in your .env file.");
                }

                const response = await fetch(`${API_BASE_URL}/api/blogs/${encodeURIComponent(slug)}`, {
                    method: "GET",
                    headers: {
                        Accept: "application/json",
                        "X-Blog-Api-Key": BLOG_API_KEY,
                    },
                    signal: controller.signal,
                });

                const result: BlogDetailsResponse = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || (response.status === 404 ? "Article not found." : `Blog API request failed (${response.status}).`));
                }

                if (!result.success || !result.data) {
                    throw new Error(result.message || "Article not found.");
                }

                setBlog(result.data);
            } catch (err) {
                if (err instanceof Error && err.name !== "AbortError") {
                    setError(err.message || "Unable to load this article.");
                }
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }

        loadBlog();
        return () => controller.abort();
    }, [slug]);

    return (
        // <NavLayout title={blog?.title || "Blog"} subtitle={`Home -> Blog${blog ? ` -> ${blog.title}` : ""}`}>
            <Container maxWidth="md" sx={{ py: { xs: 3, md: 6 } }}>
                <Button component={RouterLink} to="/blogs" sx={{ mb: 3 }}>
                    ← Back to Blog
                </Button>

                {loading && (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
                        <CircularProgress />
                    </Box>
                )}

                {!loading && error && <Alert severity="error">{error}</Alert>}

                {!loading && blog && (
                    <article>
                        <Typography variant="h3" component="h1" sx={{ fontWeight: 800, color: "#1e3a8a", mb: 2, fontSize: { xs: "2rem", md: "2.7rem" } }}>
                            {blog.title}
                        </Typography>

                        {blog.published_at && (
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                Published {blog.published_at}
                            </Typography>
                        )}

                        {blog.excerpt && (
                            <Typography sx={{ fontSize: "1.05rem", color: "#555", lineHeight: 1.8, mb: 3 }}>
                                {blog.excerpt}
                            </Typography>
                        )}

                        <Box
                            sx={{
                                color: "#444",
                                lineHeight: 1.9,
                                overflowWrap: "anywhere",
                                "& img": { maxWidth: "100%", height: "auto", borderRadius: 2 },
                                "& h1, & h2, & h3": { color: "#1e3a8a", mt: 3, mb: 1.5 },
                                "& p": { mb: 2 },
                                "& a": { color: "#2563eb" },
                                "& ul, & ol": { pl: 3, mb: 2 },
                                "& table": { display: "block", maxWidth: "100%", overflowX: "auto" },
                            }}
                            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(blog.content || "") }}
                        />
                    </article>
                )}
            </Container>
        // </NavLayout>
    );
}
