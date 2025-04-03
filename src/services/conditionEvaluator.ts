import { ConditionConfig, ConditionResult } from "../types";

export class ConditionEvaluator {
  static evaluate(config: ConditionConfig): ConditionResult {
    const { value, operator, target, type } = config;
    
    // Convert values if type is number
    const val = type === 'number' ? Number(value) : value;
    const tgt = type === 'number' ? Number(target) : target;
    
    let isValid = false;
    
    switch (operator) {
      case '>':
        isValid = val > tgt;
        break;
      case '<':
        isValid = val < tgt;
        break;
      case '>=':
        isValid = val >= tgt;
        break;
      case '<=':
        isValid = val <= tgt;
        break;
      case '==':
        isValid = val == tgt;
        break;
      case '!=':
        isValid = val != tgt;
        break;
      case 'between':
        if (Array.isArray(tgt)) {
          isValid = val > tgt[0] && val < tgt[1];
        }
        break;
    }

    return {
      isValid,
      context: {
        value: val,
        operator,
        target: tgt,
      }
    };
  }
}