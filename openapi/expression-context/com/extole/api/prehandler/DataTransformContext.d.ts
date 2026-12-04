import type { DataContext } from "../DataContext";
import type { PrehandlerContext } from "./PrehandlerContext";

/**
 * The context of a JavaScript transform in an event data mapping.
 * The transform returns the new value of one field and changes nothing else.
 */
export interface DataTransformContext extends DataContext, PrehandlerContext {
    getValue(): unknown | null;
}
