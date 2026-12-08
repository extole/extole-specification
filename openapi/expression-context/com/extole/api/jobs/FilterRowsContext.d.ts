import type { DataContext } from "../DataContext";
import type { NativeMap } from "../../native/collection/NativeMap";

export interface FilterRowsContext extends DataContext {
    getRow(): NativeMap<string, unknown>;
}
