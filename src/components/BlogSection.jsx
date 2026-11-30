import { useState, useEffect, useCallback } from "react";
import {
    Alert, Box, Typography, Container, Card, CardContent, Button,
    CircularProgress, Avatar,
} from "@mui/material";
import { CalendarToday } from "@mui/icons-material";
import PersonIcon from "@mui/icons-material/Person";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = (
    import.meta.env.VITE_BLOG_API_BASE_URL || "https://merchant.xpaylite.com"
).replace(/\/$/, "");
const BLOG_API_KEY = import.meta.env.VITE_BLOG_API_KEY || "";
const POSTS_PER_PAGE = 3;

function BlogSection() {
    const navigate = useNavigate();
    const [blogs, setBlogs] = useState([]);
    const [page, setPage] = useState(0);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [error, setError] = useState("");

    const fetchBlogs = useCallback(async (pageNumber, append = false) => {
        setLoading(true);
        setError("");
        try {
            if (!BLOG_API_KEY) {
                throw new Error("Blog API key is missing. Add VITE_BLOG_API_KEY to your .env file.");
            }
            const response = await fetch(
                `${API_BASE_URL}/api/blogs?page=${pageNumber}&per_page=${POSTS_PER_PAGE}`,
                {
                    headers: {
                        Accept: "application/json",
                        "X-Blog-Api-Key": BLOG_API_KEY,
                    },
                }
            );
            const result = await response.json();
            if (!response.ok || !result.success) {
                throw new Error(result.message || `Blog API request failed (${response.status}).`);
            }
            const items = result.data?.items || [];
            const formatted = items.map((post) => ({
                id: post.id,
                slug: post.slug,
                title: post.title,
                date: post.published_at || "",
                // Author is not present in the API response documented in the PDF.
                author: "Team XPay Lite",
                excerpt: post.excerpt || "Read the complete article for more details.",
                
                image:
                (typeof post.first_image_url === "string" &&
                    post.first_image_url.trim() !== ""
                    ? post.first_image_url
                    : null) ||
                (Array.isArray(post.images)
                    ? post.images.find(
                        (img) => typeof img === "string" && img.trim() !== ""
                    )
                    : null) ||
                "/images/blog-placeholder.jpg",

                url: `/blog/${post.slug}`,
            }));
            setBlogs((current) => append ? [...current, ...formatted] : formatted);
            setPage(pageNumber);
            setHasMore(Boolean(result.data?.pagination?.has_more));
        } catch (err) {
            const message = err instanceof Error ? err.message : "Unable to load blog articles.";
            setError(message);
            console.error("Error fetching XPay Lite blogs:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { void fetchBlogs(1); }, [fetchBlogs]);

    const loadMore = () => {
        if (!loading && hasMore) void fetchBlogs(page + 1, true);
    };

    return (
        <Box
            sx={{
                py: { xs: 6, md: 12 },
                backgroundImage: "url('/images/blogbg4.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
            >
            <Container maxWidth="lg">
                <Box textAlign="center" mb={10}>
                    <Typography variant="subtitle1" sx={{ color: "#3b82f6", fontWeight: 600, letterSpacing: 1, mb: 1 }}>
                        Latest News & Blog
                    </Typography>
                    <Typography variant="h2" sx={{
                        fontSize: { xs: "1.75rem", md: "2.5rem" }, fontWeight: 700,
                        color: "#1e3a8a", lineHeight: 1.2,
                    }}>
                        Read Our Latest Articles
                    </Typography>
                </Box>

                {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

                {loading && blogs.length === 0 ? (
                    <Box textAlign="center" py={8}><CircularProgress sx={{ color: "#22c55e" }} /></Box>
                ) : (
                    <>
                        {!loading && !error && blogs.length === 0 && (
                            <Alert severity="info">No published blog articles are available right now.</Alert>
                        )}
                        <Box sx={{
                            display: "grid",
                            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
                            columnGap: 3, rowGap: 8,
                        }}>
                            {blogs.map((blog) => (
                                <Card key={blog.id} sx={{
                                    display: "flex", justifyContent: "space-between", position: "relative",
                                    overflow: "visible", borderRadius: 4, background: "#fff", minHeight: 390,
                                    pb: 2, px: 2, boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
                                    transition: "0.3s",
                                    "&:hover": { transform: "translateY(-8px)", boxShadow: "0 20px 40px rgba(0,0,0,0.1)" },
                                }}>
                                    <Box sx={{ pt: 3, px: 1, display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                                        <Typography sx={{
                                            writingMode: "vertical-rl", transform: "rotate(180deg)",
                                            color: "#1e3a8a", fontSize: "15px", fontWeight: 600,
                                        }}>{blog.date}</Typography>
                                        <CalendarToday sx={{ fontSize: 15, color: "#1e3a8a", mb: 1, mt: 1.5 }} />
                                    </Box>
                                    <Box sx={{ position: "relative", flex: 1, minWidth: 0 }}>
                                        <Box sx={{
                                            position: "absolute", top: -40, right: 0, width: "85%", zIndex: 2,
                                            "&::after": {
                                                content: '""', position: "absolute", inset: 0, borderRadius: "12px",
                                                background: "linear-gradient(180deg, rgba(30,58,138,0.15), rgba(30,58,138,0.35))",
                                                opacity: 0, transition: "0.3s ease", pointerEvents: "none",
                                            },
                                            "&:hover::after": { opacity: 1 },
                                        }}>
                                            
                                            
                                            <Box
                                            component="img"
                                            src={blog.image || "/images/blog-placeholder.png"}
                                            alt={blog.title}
                                            onError={(event) => {
                                                const img = event.currentTarget;
                                                img.onerror = null;
                                                img.src = "/images/blog-placeholder.png";
                                            }}
                                            sx={{
                                                width: "100%",
                                                height: 180,
                                                objectFit: "cover",
                                                borderRadius: 3,
                                                boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
                                                display: "block",
                                            }}
                                            />


                                        </Box>
                                        <CardContent sx={{ pt: 6, mt: "135px", px: 0 }}>
                                            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                                                <Avatar sx={{ width: 28, height: 28, bgcolor: "#e2e8f0", color: "#64748b" }}>
                                                    <PersonIcon sx={{ fontSize: 16 }} />
                                                </Avatar>
                                                <Typography variant="body2" color="#94a3b8">{blog.author}</Typography>
                                            </Box>
                                            <Typography sx={{ fontWeight: 600, color: "#1e3a8a", mb: 1.5, lineHeight: 1.4 }}>
                                                {blog.title}
                                            </Typography>
                                            <Typography sx={{ color: "#64748b", fontSize: "0.9rem", mb: 2 }}>
                                                {blog.excerpt}
                                            </Typography>
                                            <Button onClick={() => navigate(blog.url)} variant="text" sx={{
                                                p: 0, minWidth: 0, fontSize: "0.85rem", color: "#64748b",
                                                textTransform: "none", "&:hover": { color: "#3b82f6" },
                                            }}>
                                                Read More →
                                            </Button>
                                        </CardContent>
                                    </Box>
                                </Card>
                            ))}
                        </Box>
                        {hasMore && (
                            <Box textAlign="center" mt={6}>
                                <Button variant="contained" onClick={loadMore} disabled={loading} disableElevation sx={{
                                    bgcolor: "#3b82f6", color: "white", mt: 4, px: 5, py: 1.5,
                                    borderRadius: 2, fontWeight: 600, textTransform: "none", fontSize: "1rem",
                                    transition: "all 0.2s ease",
                                    "&:hover": { bgcolor: "#1e3a8a", transform: "translateY(-2px)" },
                                }}>
                                    {loading ? "Loading..." : "Load more"}
                                </Button>
                            </Box>
                        )}
                    </>
                )}
            </Container>
        </Box>
    );
}

export default BlogSection;
