export type TContextMenu = {
  id: string;
  top: number | boolean;
  left: number | boolean;
  right: number | boolean;
  bottom: number | boolean;
};
export type Operator = '>' | '<' | '>=' | '<=' | '==' | '!=' | 'between';
export type ValueType = 'number' | 'text';

export interface ConditionConfig {
  value: string | number;
  operator: Operator;
  target: string | number;
  type: ValueType;
}

export interface ConditionResult {
  isValid: boolean;
  context: {
    value: string | number;
    operator: Operator;
    target: string | number;
  };
}