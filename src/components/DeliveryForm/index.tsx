import type { CSSProperties, ReactNode } from "react";
import { AiOutlineCheck } from "react-icons/ai";
import { HiX } from "react-icons/hi";
import styled from "styled-components";
import type {
  DeliveryDetails,
  DeliveryField,
  FieldValidity,
} from "../../types";
import { ADDRESS_MAX_LENGTH, PHONE_CHARS_RE } from "../../validation";
import "./styles.css";

const Form = styled.form`
  display: grid;
  grid-gap: 30px;
  grid-template-columns: auto auto;

  @media only screen and (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const VALID = "#1bd97b";
const INVALID = "#ff961b";
const EMPTY = "#cccccc";

interface FieldRowProps {
  filled: boolean;
  valid: boolean;
  height?: number;
  style?: CSSProperties;
  children: ReactNode;
}

function FieldRow({ filled, valid, height, style, children }: FieldRowProps) {
  const color = !filled ? EMPTY : valid ? VALID : INVALID;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        margin: 10,
        padding: 5,
        height,
        border: `2px solid ${color}`,
        ...style,
      }}
    >
      {children}
      {filled &&
        (valid ? (
          <AiOutlineCheck color={VALID} size={20} style={{ marginLeft: 10 }} />
        ) : (
          <HiX color={INVALID} size={20} style={{ marginLeft: 10 }} />
        ))}
    </div>
  );
}

interface DeliveryFormProps {
  details: DeliveryDetails;
  validity: FieldValidity;
  dropshipping: boolean;
  height: number;
  onChange: (field: DeliveryField, value: string) => void;
}

function DeliveryForm({
  details,
  validity,
  dropshipping,
  height,
  onChange,
}: DeliveryFormProps) {
  const rowHeight = height / 14;

  const changePhone = (field: DeliveryField, value: string) => {
    if (PHONE_CHARS_RE.test(value)) onChange(field, value);
  };

  return (
    <Form onSubmit={(e) => e.preventDefault()} autoComplete="off">
      <div style={{ marginTop: 10 }}>
        <FieldRow
          filled={details.email.length > 0}
          valid={validity.email}
          height={rowHeight}
        >
          <input
            type="email"
            placeholder="Email"
            aria-label="Email"
            value={details.email}
            onChange={(e) => onChange("email", e.target.value)}
          />
        </FieldRow>

        <FieldRow
          filled={details.phoneNumber.length > 0}
          valid={validity.phoneNumber}
          height={rowHeight}
        >
          <input
            type="tel"
            placeholder="Phone Number"
            aria-label="Phone Number"
            value={details.phoneNumber}
            onChange={(e) => changePhone("phoneNumber", e.target.value)}
          />
        </FieldRow>

        <FieldRow
          filled={details.address.length > 0}
          valid={validity.address}
          height={height / 8}
          style={{ position: "relative" }}
        >
          <div className="char-count">
            {details.address.length} / {ADDRESS_MAX_LENGTH}
          </div>
          <textarea
            placeholder="Delivery Address"
            aria-label="Delivery Address"
            maxLength={ADDRESS_MAX_LENGTH}
            value={details.address}
            onChange={(e) => onChange("address", e.target.value)}
          />
        </FieldRow>
      </div>

      {dropshipping && (
        <div>
          <FieldRow
            filled={details.dropshipName.length > 0}
            valid={validity.dropshipName}
            height={rowHeight}
          >
            <input
              type="text"
              placeholder="Dropshipper Name"
              aria-label="Dropshipper Name"
              value={details.dropshipName}
              onChange={(e) => onChange("dropshipName", e.target.value)}
            />
          </FieldRow>

          <FieldRow
            filled={details.dropshipNumber.length > 0}
            valid={validity.dropshipNumber}
            height={rowHeight}
          >
            <input
              type="tel"
              placeholder="Dropshipper Phone Number"
              aria-label="Dropshipper Phone Number"
              value={details.dropshipNumber}
              onChange={(e) => changePhone("dropshipNumber", e.target.value)}
            />
          </FieldRow>
        </div>
      )}
    </Form>
  );
}

export default DeliveryForm;
