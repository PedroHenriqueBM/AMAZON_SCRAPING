export interface IClientHttp {


    getOriginalUrl(): string;
    setOriginalUrl(newOriginalUrl: string): void;

    getMethod(): string;
    setMethod(newMethod: string): void;

    getProtocol(): string;
    setProtocol(newProtocol: string): void;

    getHostname(): string;
    setHostname(newHostname: string): void;

    getIp(): string;
    setIp(newIp: string): void;

    getUserAgent(): string;
    setUserAgent(newUserAgent: string): void;

    getReferer(): string;
    setReferer(newReferer: string): void;
}