import errorFactory from "../../HandleErrorModule/ErrorFactory";
import { Proxy } from "./Proxy";


const proxy = new Proxy(errorFactory);

export default proxy;