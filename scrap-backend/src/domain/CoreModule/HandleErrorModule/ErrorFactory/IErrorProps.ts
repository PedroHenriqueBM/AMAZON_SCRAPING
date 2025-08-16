export interface IErrorProps {

    code?: string;
    title: string;
    description: string;
    status: number;
    statusDescription: string;
    user?: string;
    datetime?: Date;

}