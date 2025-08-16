
import type { IPropsRequestProxy } from "./IPropsRequestProxy";




export interface IProxy {

    request(props: IPropsRequestProxy): Promise<void>;


}