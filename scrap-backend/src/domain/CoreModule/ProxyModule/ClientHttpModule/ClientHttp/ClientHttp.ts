import type { IClientHttpStrategy } from "../ClientHttpStrategy/IClientHttpStrategy";
import type { IClientHttp } from "./IClientHttp";

export class ClientHttp implements IClientHttp {

    private originalUrl!: string;
    private method!: string;
    private protocol!: string;
    private hostname!: string;
    private ip!: string;
    private userAgent!: string;
    private referer!: string

    constructor(private clientHttpStrategy: IClientHttpStrategy) { }

    getOriginalUrl(): string {
        return this.originalUrl;
    }
    setOriginalUrl(newOriginalUrl: string): void {
        this.originalUrl = newOriginalUrl;
    }
    getMethod(): string {
        return this.method;
    }
    setMethod(newMethod: string): void {
        this.method = newMethod;
    }
    getProtocol(): string {
        return this.protocol;
    }
    setProtocol(newProtocol: string): void {
        this.protocol = newProtocol;
    }
    getHostname(): string {
        return this.hostname;
    }
    setHostname(newHostname: string): void {
        this.hostname = newHostname;
    }
    getIp(): string {
        return this.ip;
    }
    setIp(newIp: string): void {
        this.ip = newIp;
    }
    getUserAgent(): string {
        return this.userAgent;
    }
    setUserAgent(newUserAgent: string): void {
        this.userAgent = newUserAgent;
    }
    getReferer(): string {
        return this.referer;
    }
    setReferer(newReferer: string): void {
        this.referer = newReferer;
    }

}