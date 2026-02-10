import { useState, useEffect } from "react";
import { contentfulClient } from "@/lib/contentful";
import { Product, Store, ProductCategory, Region, ProductTag } from "@/data/products";
import { TypeProductSkeleton } from "@/types/contentful";
import { Asset } from "contentful";

interface UseProductsProps {
    store?: Store;
    category?: ProductCategory;
    region?: Region;
    tag?: ProductTag;
}

const formatCurrency = (amount: number, region: Region) => {
    switch (region) {
        case 'brasil':
            return `R$ ${amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
        case 'espanha':
        case 'europa':
            return `€ ${amount.toLocaleString('de-DE', { minimumFractionDigits: 2 })}`;
        case 'eua':
            return `$ ${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
        default:
            return `R$ ${amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    }
};

export const useProducts = ({ store, category, region, tag }: UseProductsProps = {}) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const response = await contentfulClient.getEntries<TypeProductSkeleton>({
                    content_type: "product",
                });

                const mappedProducts: Product[] = response.items.map((item) => {
                    const fields = item.fields;
                    const imageAsset = fields.image as Asset;
                    const imageUrl = imageAsset?.fields?.file?.url
                        ? `https:${imageAsset.fields.file.url}?fm=webp&q=80`
                        : "";

                    // Safe casting for enums, falling back to defaults if necessary
                    const productStore = (fields.store as Store) || "amazon";

                    let categoryTag = fields.categoryTag as string;
                    // Normalize "Mais vendidos" variations to "mais-vendidos" to match internal type
                    if (categoryTag === "Mais vendidos" || categoryTag === "mais vendidos") {
                        categoryTag = "mais-vendidos";
                    }

                    const productCategory = (categoryTag as ProductCategory) || "hot";
                    const productRegion = (fields.region as Region) || "brasil";

                    const imagesAssets = (fields.images as Asset[]) || [];
                    const imagesUrls = imagesAssets.map(img =>
                        img?.fields?.file?.url ? `https:${img.fields.file.url}?fm=webp&q=80` : ""
                    ).filter(url => url !== "");

                    const finalImages = imagesUrls.length > 0 ? imagesUrls : (imageUrl ? [imageUrl] : []);

                    const productTags = ((fields.tags as string[]) || []) as ProductTag[];

                    return {
                        id: item.sys.id,
                        title: fields.title as string,
                        description: fields.description as string,
                        originalPrice: fields.price ? formatCurrency(fields.price, productRegion) : "",
                        discountPrice: fields.promoPrice ? formatCurrency(fields.promoPrice, productRegion) : "",
                        // Calculate discount percentage if both prices exist
                        discount: fields.price && fields.promoPrice
                            ? `-${Math.round(((fields.price - fields.promoPrice) / fields.price) * 100)}%`
                            : "",
                        link: fields.affiliateLink as string,
                        images: finalImages,
                        store: productStore,
                        category: productCategory,
                        region: productRegion,
                        rating: (fields.rating as number) || 5, // Default to 5 if not set
                        reviewCount: (fields.reviewCount as number) || 0,
                        tags: productTags,
                    };
                });

                // Filter valid products based on props (since we might not be able to filter in API call yet)
                const filteredProducts = mappedProducts.filter((p) => {
                    if (store && p.store !== store) return false;
                    if (category && p.category !== category) return false;
                    if (region && p.region !== region) return false;
                    if (tag && (!p.tags || !p.tags.includes(tag))) return false;
                    return true;
                });

                setProducts(filteredProducts);
            } catch (err) {
                console.error("Error fetching products:", err);
                setError(err as Error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [store, category, region, tag]);

    return { products, loading, error };
};

export const useProduct = (id: string) => {
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;
            try {
                setLoading(true);
                const response = await contentfulClient.getEntry<TypeProductSkeleton>(id);

                const fields = response.fields;
                const imageAsset = fields.image as Asset;
                const imageUrl = imageAsset?.fields?.file?.url
                    ? `https:${imageAsset.fields.file.url}?fm=webp&q=80`
                    : "";

                // Safe casting for enums
                const productStore = (fields.store as Store) || "amazon";

                let categoryTag = fields.categoryTag as string;
                if (categoryTag === "Mais vendidos" || categoryTag === "mais vendidos") {
                    categoryTag = "mais-vendidos";
                }

                const productCategory = (categoryTag as ProductCategory) || "hot";
                const productRegion = (fields.region as Region) || "brasil";

                const imagesAssets = (fields.images as Asset[]) || [];
                const imagesUrls = imagesAssets.map(img =>
                    img?.fields?.file?.url ? `https:${img.fields.file.url}?fm=webp&q=80` : ""
                ).filter(url => url !== "");

                const finalImages = imagesUrls.length > 0 ? imagesUrls : (imageUrl ? [imageUrl] : []);

                // Logic updated to handle "Mais Vendidos" (no promo price)
                // If promoPrice exists, it's a sale: original is struck through, discount is shown.
                // If NO promoPrice, it's normal price: original is empty, price is shown as main.
                const hasPromo = !!fields.promoPrice;

                const originalPrice = hasPromo && fields.price
                    ? formatCurrency(fields.price, productRegion)
                    : "";

                const discountPrice = hasPromo
                    ? formatCurrency(fields.promoPrice, productRegion)
                    : (fields.price ? formatCurrency(fields.price, productRegion) : "");

                const discount = hasPromo && fields.price
                    ? `-${Math.round(((fields.price - fields.promoPrice) / fields.price) * 100)}%`
                    : "";

                const mappedProduct: Product = {
                    id: response.sys.id,
                    title: fields.title as string,
                    description: fields.description as string,
                    originalPrice: originalPrice,
                    discountPrice: discountPrice,
                    discount: discount,
                    link: fields.affiliateLink as string,
                    images: finalImages,
                    store: productStore,
                    category: productCategory,
                    region: productRegion,
                    rating: (fields.rating as number) || 5,
                    reviewCount: (fields.reviewCount as number) || 0,
                };

                setProduct(mappedProduct);
            } catch (err) {
                console.error("Error fetching product:", err);
                setError(err as Error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    return { product, loading, error };
};
