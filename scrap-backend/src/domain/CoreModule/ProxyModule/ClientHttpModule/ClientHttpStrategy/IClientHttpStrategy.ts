import type { IStrategyService } from "../../../StrategyModule/StrategyService/IStrategyService";

export interface IClientHttpStrategy extends IStrategyService {

    checkOriginalUrl(originalUrl: string): void;
    checkMethod(method: string): void;
    checkProtocol(protocol: string): void;
    checkHostname(hostname: string): void;
    checkIp(ip: string): void;
    checkUserAgent(userAgent: string): void;
    checkReferer(referer: string): void;

}