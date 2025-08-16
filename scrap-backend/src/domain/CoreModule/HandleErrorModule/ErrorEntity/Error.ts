import type { IError } from "./IError";

export class Error implements IError {

    private code!: string;
    private title!: string;
    private description!: string;
    private status!: number;
    private statusDescription!: string;
    private user?: string;
    private datetime?: Date;

    getCode(): string {
        return this.code;
    }
    setCode(newCode: string): void {
        this.code = newCode;
    }
    getTitle(): string {
        return this.title;
    }
    setTitle(newTitle: string): void {
        this.title = newTitle;
    }
    getDescription(): string {
        return this.description;
    }
    setDescription(newDescription: string): void {
        this.description = newDescription;
    }
    getStatus(): number {
        return this.status;
    }
    setStatus(newStatus: number): void {
        this.status = newStatus;
    }
    getStatusDescription(): string {
        return this.statusDescription;
    }
    setStatusDescription(newStatusDescription: string): void {
        this.statusDescription = newStatusDescription;
    }
    getUser(): string | undefined {
        return this.user;
    }
    setUser(newUser?: string): void {
        this.user = newUser;
    }
    getDateTime(): Date | undefined {
        return this.datetime;
    }
    setDateTime(newDateTime?: Date): void {
        this.datetime = newDateTime;
    }

    toJSON(): this {
        const copy = { ...this };
        return copy;
    }
    send(): this {
        const copy = { ...this };
        delete copy.user;
        return copy;
    }

}