export interface NavItem {
  label: string;
  href: string;
}

export interface CalculatorState {
  agencyLeads: number;
  activeClients: number;
  clientRetainer: number; // Used for client retainer
  dealValue: number;      // Used for agency deal value
}