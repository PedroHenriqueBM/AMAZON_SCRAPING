
import type { IHttpStatusService } from "./IHttpStatusService";

export class HttpStatusService implements IHttpStatusService {
    public static readonly httpstates = {
        "400": {
            message: "The server cannot or will not process the request due to something that is perceived as a client error (for example, malformed request syntax, invalid request message framing, or misleading request routing).",
            status: 400
        },
        "500": {
            message: "The server has encountered a situation it cannot handle.",
            status: 500
        }
    }
}