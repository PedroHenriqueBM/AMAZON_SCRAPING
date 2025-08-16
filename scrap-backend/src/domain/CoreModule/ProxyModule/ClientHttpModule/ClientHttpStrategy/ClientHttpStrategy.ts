
import { StrategyService } from "../../../StrategyModule/StrategyService/StrategyService";
import type { IClientHttpStrategy } from "./IClientHttpStrategy";

export class ClientHttpStrategy extends StrategyService implements IClientHttpStrategy {

    checkOriginalUrl(originalUrl: string): void {
        throw new Error("Method not implemented.");
    }
    checkMethod(method: string): void {
        throw new Error("Method not implemented.");
    }
    checkProtocol(protocol: string): void {
        throw new Error("Method not implemented.");
    }
    checkHostname(hostname: string): void {
        throw new Error("Method not implemented.");
    }
    checkIp(ip: string): void {
        throw new Error("Method not implemented.");
    }
    checkUserAgent(userAgent: string): void {
        throw new Error("Method not implemented.");
    }
    checkReferer(referer: string): void {
        throw new Error("Method not implemented.");
    }


}
