import checkEnvironmentVariablesStrategy from "../CheckEnvironmentsVariablesStrategy";
import { CheckEnvironmentsVariablesService } from "./CheckEnvironmentsVariablesService";


const checkEnvironmentsVariableService = new CheckEnvironmentsVariablesService(checkEnvironmentVariablesStrategy)

export default checkEnvironmentsVariableService;