import { useState, useEffect } from "react";
import { contentfulClient } from "@/lib/contentful";
import { BlogPost } from "@/data/blogPosts";
import { TypeBlogPostSkeleton } from "@/types/contentful";
import { Asset } from "contentful";
import { documentToHtmlString } from "@contentful/rich-text-html-renderer";
import { Document as ContentfulDocument } from "@contentful/rich-text-types";

export const useBlogPosts = (category?: string) => {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setLoading(true);
                const response = await contentfulClient.getEntries<TypeBlogPostSkeleton>({
                    content_type: "blogPost",
                    "fields.categoryTag": category,
                });

                const mappedPosts: BlogPost[] = response.items.map((item) => {
                    const fields = item.fields;
                    const imageAsset = fields.image as Asset;
                    const imageUrl = imageAsset?.fields?.file?.url
                        ? `https:${imageAsset.fields.file.url}?fm=webp&q=80`
                        : "";

                    // Convert Rich Text to HTML string
                    // In a real app, you might want to render the Rich Text directly in the component
                    const contentHtml = fields.content ? documentToHtmlString(fields.content as ContentfulDocument) : "";

                    // Format date
                    const date = new Date(fields.date as string);
                    const formattedDate = new Intl.DateTimeFormat('pt-BR', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric'
                    }).format(date);

                    // Extract plain text from Rich Text for excerpt
                    let excerptText = "";
                    if (fields.content && (fields.content as any).content) {
                        const content = (fields.content as any).content;
                        // Try to find the first paragraph with content
                        for (const node of content) {
                            if (node.nodeType === 'paragraph' && node.content) {
                                for (const innerNode of node.content) {
                                    if (innerNode.nodeType === 'text' && innerNode.value.trim().length > 0) {
                                        excerptText = innerNode.value;
                                        break;
                                    }
                                }
                            }
                            if (excerptText) break;
                        }
                    }

                    const finalExcerpt = excerptText ? excerptText.slice(0, 150) + "..." : "Leia mais sobre este assunto...";

                    return {
                        id: fields.slug as string || item.sys.id,
                        title: fields.title as string,
                        excerpt: finalExcerpt,
                        content: contentHtml,
                        image: imageUrl,
                        category: fields.categoryTag as string,
                        date: formattedDate,
                        readTime: fields.readingTime as string,
                    };
                });

                setPosts(mappedPosts);
            } catch (err) {
                console.error("Error fetching blog posts:", err);
                setError(err as Error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, [category]);

    return { posts, loading, error };
};
