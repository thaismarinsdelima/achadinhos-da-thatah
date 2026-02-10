import { EntryFieldTypes } from "contentful";

export interface TypeBlogPostSkeleton {
    contentTypeId: "blogPost";
    fields: {
        title: EntryFieldTypes.Text;
        slug: EntryFieldTypes.Text;
        content: EntryFieldTypes.RichText;
        image: EntryFieldTypes.AssetLink;
        date: EntryFieldTypes.Date;
        categoryTag: EntryFieldTypes.Text;
        readingTime: EntryFieldTypes.Text;
    };
}

export interface TypeProductSkeleton {
    contentTypeId: "product";
    fields: {
        title: EntryFieldTypes.Text;
        description: EntryFieldTypes.Text;
        price: EntryFieldTypes.Number;
        promoPrice: EntryFieldTypes.Number;
        affiliateLink: EntryFieldTypes.Text;
        image: EntryFieldTypes.AssetLink;
        categoryTag: EntryFieldTypes.Text;
        store: EntryFieldTypes.Text; // Assuming store is a text field based on usage
        region: EntryFieldTypes.Text; // Assuming region is a text field based on usage
        rating: EntryFieldTypes.Number;
        reviewCount: EntryFieldTypes.Number;
        images: EntryFieldTypes.Array<EntryFieldTypes.AssetLink>;
        tags: EntryFieldTypes.Array<EntryFieldTypes.Symbol>;
    };
}
