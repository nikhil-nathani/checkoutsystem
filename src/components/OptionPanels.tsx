import styled from "styled-components";
import type { PaymentMethod, ShipmentMethod } from "../types";
import SectionTitle from "./SectionTitle";

const SHIPMENT_METHODS: ShipmentMethod[] = [
  { id: 1, name: "GO-SEND", price: 15000, estimation: "Today" },
  { id: 2, name: "JNE", price: 9000, estimation: "2 days" },
  { id: 3, name: "Personal Courier", price: 29000, estimation: "1 day" },
];

const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 1, name: "E-Wallet" },
  { id: 2, name: "Bank Transfer" },
  { id: 3, name: "Virtual Account" },
];

const Panel = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 30px;
  flex-direction: column;

  @media only screen and (max-width: 600px) {
    align-items: center;
  }
`;

const OptionList = styled.div`
  display: flex;
  gap: 10px;

  @media only screen and (max-width: 600px) {
    flex-direction: column;
    align-items: center;
  }
`;

const Option = styled.button<{ $selected: boolean; $height: number }>`
  width: 180px;
  height: ${(p) => p.$height}px;
  margin: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  font: inherit;
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  border: 2px solid ${(p) => (p.$selected ? "#31dc87" : "#cccccc")};
  background-color: ${(p) => (p.$selected ? "#e7faf0" : "#ffffff")};

  div {
    padding: 2px;
    margin-left: 5px;
  }
`;

interface PanelProps<T> {
  title: string;
  options: T[];
  selected?: T;
  onSelect: (option: T) => void;
  optionHeight: number;
  detail: (option: T) => string | null;
}

function OptionPanel<T extends { id: number; name: string }>({
  title,
  options,
  selected,
  onSelect,
  optionHeight,
  detail,
}: PanelProps<T>) {
  return (
    <Panel>
      <SectionTitle>{title}</SectionTitle>
      <OptionList>
        {options.map((option) => (
          <Option
            key={option.id}
            type="button"
            aria-pressed={selected?.id === option.id}
            $selected={selected?.id === option.id}
            $height={optionHeight}
            onClick={() => onSelect(option)}
          >
            <div style={{ fontWeight: 600 }}>{option.name}</div>
            {detail(option) && (
              <div style={{ fontWeight: "bold" }}>{detail(option)}</div>
            )}
          </Option>
        ))}
      </OptionList>
    </Panel>
  );
}

interface ShipmentPanelProps {
  selected?: ShipmentMethod;
  onSelect: (method: ShipmentMethod) => void;
  optionHeight: number;
}

export function ShipmentPanel(props: ShipmentPanelProps) {
  return (
    <OptionPanel
      title="Shipment"
      options={SHIPMENT_METHODS}
      detail={(method) => method.price.toLocaleString()}
      {...props}
    />
  );
}

interface PaymentPanelProps {
  selected?: PaymentMethod;
  onSelect: (method: PaymentMethod) => void;
  optionHeight: number;
}

export function PaymentPanel(props: PaymentPanelProps) {
  return (
    <OptionPanel
      title="Payment"
      options={PAYMENT_METHODS}
      detail={(method) => (method.id === 1 ? "1,500,000 left" : null)}
      {...props}
    />
  );
}
