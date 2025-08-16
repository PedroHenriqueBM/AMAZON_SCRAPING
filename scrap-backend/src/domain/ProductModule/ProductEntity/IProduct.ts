export interface IProduct {

    getTitle(): string;
    setTitle(newTitle: string): void;

    getRating(): string | undefined;
    setRating(newRating?: string): void;

    getReview(): string | undefined;
    setReview(newReview?: string): void;

    getImageURL(): string | undefined;
    setImageURL(newImageURL?: string): void;

    toJSON(): this;

}