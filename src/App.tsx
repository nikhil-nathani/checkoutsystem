import { useState } from "react";
import { AiOutlineArrowLeft } from "react-icons/ai";
import { FaChevronRight } from "react-icons/fa";
import styled from "styled-components";
import Checkbox from "./components/Checkbox";
import DeliveryForm from "./components/DeliveryForm";
import { PaymentPanel, ShipmentPanel } from "./components/OptionPanels";
import SectionTitle from "./components/SectionTitle";
import Summary from "./components/Summary";
import useWindowDimensions from "./hooks/useWindowDimensions";
import { generateOrderId, orderTotal } from "./pricing";
import type {
  DeliveryDetails,
  DeliveryField,
  PaymentMethod,
  ShipmentMethod,
  Step,
} from "./types";
import { canContinueToPayment, validateDelivery } from "./validation";

const Page = styled.div`
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fffae6;
`;

const Card = styled.main`
  width: 90%;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: white;
  box-shadow: 2px 10px 20px rgba(255, 138, 0, 0.1);
`;

const StepIndicator = styled.ol`
  margin: -30px 0 0;
  padding: 0;
  list-style: none;
  width: 60%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fffae6;
  border-radius: 100px;

  @media only screen and (max-width: 600px) {
    margin-top: 0;
    width: 100%;
    border-radius: 0;
  }
`;

const StepItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StepNumber = styled.div<{ $active: boolean }>`
  border-radius: 50px;
  font-size: 18px;
  font-weight: 500;
  width: 35px;
  height: 35px;
  background: ${(p) => (p.$active ? "#ff8a00" : "#ffe4b8")};
  color: ${(p) => (p.$active ? "#fff" : "#ff8a00")};
  margin-right: 10px;
  display: flex;
  align-content: center;
  justify-content: center;
  flex-wrap: wrap;

  @media only screen and (max-width: 600px) {
    font-size: 12px;
    font-weight: 400;
    width: 20px;
    height: 20px;
  }
`;

const StepTitle = styled.p`
  font-size: 16px;
  font-weight: 500;
  color: #ff8a00;

  @media only screen and (max-width: 600px) {
    font-size: 12px;
    font-weight: 400;
  }
`;

const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: auto 300px;
  gap: 30px;

  @media only screen and (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const BackLink = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 10px 0;
  padding: 0;
  border: none;
  background: none;
  font: inherit;
  font-size: 14px;
  color: inherit;

  &:enabled {
    cursor: pointer;
  }
`;

const STEPS = ["Delivery", "Payment", "Finish"];

function StepBanner({ step }: { step: Step }) {
  return (
    <StepIndicator>
      {STEPS.map((title, index) => (
        <StepItem key={title}>
          {index > 0 && (
            <FaChevronRight
              size={20}
              color="#ff8a00"
              style={{ marginLeft: 10, marginRight: 10 }}
            />
          )}
          <StepNumber $active={index + 1 <= step}>{index + 1}</StepNumber>
          <StepTitle>{title}</StepTitle>
        </StepItem>
      ))}
    </StepIndicator>
  );
}

const EMPTY_DETAILS: DeliveryDetails = {
  email: "",
  phoneNumber: "",
  address: "",
  dropshipName: "",
  dropshipNumber: "",
};

function App() {
  const { width, height } = useWindowDimensions();
  const [itemCount] = useState(() => Math.floor(Math.random() * 50) + 1);
  const [step, setStep] = useState<Step>(1);
  const [dropshipping, setDropshipping] = useState(true);
  const [details, setDetails] = useState(EMPTY_DETAILS);
  const [selectedShipment, setSelectedShipment] = useState<ShipmentMethod>();
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>();
  const [orderId, setOrderId] = useState("");

  const validity = validateDelivery(details);
  const total = orderTotal(
    itemCount,
    selectedShipment?.price ?? 0,
    dropshipping,
  );

  const updateDetail = (field: DeliveryField, value: string) =>
    setDetails((prev) => ({ ...prev, [field]: value }));

  const toggleDropshipping = () => {
    if (dropshipping) {
      setDetails((prev) => ({ ...prev, dropshipName: "", dropshipNumber: "" }));
    }
    setDropshipping(!dropshipping);
  };

  const handleContinue = () => {
    if (step === 1 && canContinueToPayment(validity, dropshipping)) {
      setStep(2);
    } else if (step === 2 && selectedPayment && selectedShipment) {
      setOrderId(generateOrderId());
      setStep(3);
    }
  };

  return (
    <Page>
      <Card>
        <StepBanner step={step} />

        <div style={{ width: "90%" }}>
          {step < 3 && (
            <BackLink
              type="button"
              disabled={step !== 2}
              onClick={() => setStep(1)}
            >
              <AiOutlineArrowLeft size={30} />
              {step === 1 ? "Back to cart" : "Back to delivery"}
            </BackLink>
          )}

          <ContentWrapper>
            <div>
              {step === 1 && (
                <>
                  <div
                    style={{
                      minHeight: height / 10,
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      columnGap: width * 0.07,
                    }}
                  >
                    <SectionTitle>Delivery Details</SectionTitle>
                    <Checkbox
                      isChecked={dropshipping}
                      onToggle={toggleDropshipping}
                    />
                  </div>
                  <DeliveryForm
                    details={details}
                    validity={validity}
                    dropshipping={dropshipping}
                    height={height}
                    onChange={updateDetail}
                  />
                </>
              )}

              {step === 2 && (
                <>
                  <ShipmentPanel
                    selected={selectedShipment}
                    onSelect={setSelectedShipment}
                    optionHeight={height * 0.08}
                  />
                  <PaymentPanel
                    selected={selectedPayment}
                    onSelect={setSelectedPayment}
                    optionHeight={height * 0.08}
                  />
                </>
              )}

              {step === 3 && selectedShipment && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    marginTop: 40,
                  }}
                >
                  <div>
                    <SectionTitle>Thank you</SectionTitle>
                    <div style={{ fontSize: 14, margin: "5px 0" }}>
                      Order ID : {orderId}
                    </div>
                    <div style={{ color: "grey", fontSize: 14 }}>
                      Your items will be delivered by{" "}
                      {selectedShipment.estimation} with {selectedShipment.name}
                    </div>
                    <BackLink
                      type="button"
                      style={{ marginTop: 20, color: "#666666" }}
                      onClick={() => window.location.reload()}
                    >
                      <AiOutlineArrowLeft size={14} />
                      Go to homepage
                    </BackLink>
                  </div>
                </div>
              )}
            </div>

            <Summary
              itemCount={itemCount}
              dropshipping={dropshipping}
              total={total}
              step={step}
              selectedShipment={selectedShipment}
              selectedPayment={selectedPayment}
              onContinue={handleContinue}
            />
          </ContentWrapper>
        </div>
      </Card>
    </Page>
  );
}

export default App;
