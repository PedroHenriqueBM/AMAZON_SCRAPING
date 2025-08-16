
export interface IError {

    getCode(): string;
    setCode(newCode: string): void;

    getTitle(): string;
    setTitle(newTitle: string): void;

    getDescription(): string;
    setDescription(newDescription: string): void;

    getStatus(): number;
    setStatus(newStatus: number): void;

    getStatusDescription(): string;
    setStatusDescription(newStatusDescription: string): void;

    getUser(): string | undefined;
    setUser(newUser?: string): void;

    getDateTime(): Date | undefined;
    setDateTime(newDateTime?: Date): void;

    toJSON(): this;
    send(): this;

}