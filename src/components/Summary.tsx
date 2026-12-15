import styled from "styled-components";
import { DROPSHIP_FEE, ITEM_PRICE } from "../pricing";
import type { PaymentMethod, ShipmentMethod, Step } from "../types";

const Row = styled.div`
  display: flex;
  flex-direction: row;
  width: 95%;
  margin-top: 5px;
  font-size: 14px;
`;

const Label = styled.div`
  flex: 1;
  color: #676767;
`;

const Amount = styled.div`
  font-weight: bold;
  text-align: right;
`;

const Highlight = styled.div`
  margin: 5px;
  font-weight: bold;
  color: #31dc87;
`;

const ActionButton = styled.button<{ $enabled: boolean }>`
  width: 100%;
  height: 95px;
  margin-top: 5px;
  border: none;
  font: inherit;
  font-size: 18px;
  color: white;
  cursor: pointer;
  background-color: ${(p) => (p.$enabled ? "#ff8a00" : "#cccccc")};
  box-shadow: 1px 2px 9px #f4aab9;
`;

interface SummaryProps {
  itemCount: number;
  dropshipping: boolean;
  total: number;
  step: Step;
  selectedShipment?: ShipmentMethod;
  selectedPayment?: PaymentMethod;
  onContinue: () => void;
}

function Summary({
  itemCount,
  dropshipping,
  total,
  step,
  selectedShipment,
  selectedPayment,
  onContinue,
}: SummaryProps) {
  const paymentReady = Boolean(selectedPayment && selectedShipment);

  let actionLabel = "Continue to payment";
  if (step === 2) {
    actionLabel = selectedPayment
      ? `Pay with ${selectedPayment.name}`
      : "Choose payment method";
  }

  return (
    <aside
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: 10,
      }}
    >
      <div style={{ width: "100%" }}>
        <div
          style={{
            color: "#ff8a00",
            fontWeight: "bold",
            margin: 5,
            fontSize: 36,
          }}
        >
          Summary
        </div>
        <div style={{ color: "grey", margin: 5, fontSize: 14 }}>
          {itemCount} items purchased
        </div>

        {(selectedPayment || selectedShipment) && (
          <hr
            style={{
              width: "60%",
              border: "none",
              borderTop: "1px solid #cccccc",
              margin: "10px 0 0 5px",
            }}
          />
        )}

        {step > 1 && selectedShipment && (
          <div>
            <div style={{ fontSize: 14, margin: 5 }}>Delivery estimation</div>
            <Highlight style={{ fontSize: 16 }}>
              {selectedShipment.estimation} by {selectedShipment.name}
            </Highlight>
          </div>
        )}

        {step > 1 && selectedPayment && (
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div style={{ fontSize: 14, margin: 5 }}>Payment Method</div>
            <Highlight style={{ fontSize: 14 }}>
              {selectedPayment.name}
            </Highlight>
          </div>
        )}
      </div>

      <div
        style={{
          marginTop: 18,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Row>
          <Label>Cost of goods</Label>
          <Amount>{(itemCount * ITEM_PRICE).toLocaleString()}</Amount>
        </Row>

        {dropshipping && (
          <Row>
            <Label>Dropshipping Fee</Label>
            <Amount>{DROPSHIP_FEE.toLocaleString()}</Amount>
          </Row>
        )}

        {step > 1 && selectedShipment && (
          <Row>
            <Label>
              <b>{selectedShipment.name}</b> shipment
            </Label>
            <Amount>{selectedShipment.price.toLocaleString()}</Amount>
          </Row>
        )}

        <Row style={{ fontSize: 24, color: "#ff8a00", fontWeight: "bold" }}>
          <div style={{ flex: 1 }}>Total</div>
          <div>{total.toLocaleString()}</div>
        </Row>

        {step < 3 && (
          <ActionButton
            type="button"
            $enabled={step === 1 || paymentReady}
            onClick={onContinue}
          >
            {actionLabel}
          </ActionButton>
        )}
      </div>
    </aside>
  );
}

export default Summary;
