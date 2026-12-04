import type { ClientContext } from "./ClientContext";
import type { CommonServices } from "./service/CommonServices";
import type { NativeMap } from "../native/collection/NativeMap";

/**
 * The input values of one record, such as a file row or an inbound event's data, with the client and the common services.
 */
export interface DataContext {
    getClientContext(): ClientContext;
    getCommonServices(): CommonServices;
    getData(): NativeMap<string, unknown>;
}
