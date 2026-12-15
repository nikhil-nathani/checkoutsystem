import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { orderTotal } from "./pricing";
import { validateDelivery } from "./validation";

async function fillDeliveryDetails(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Email"), "nikhil@example.com");
  await user.type(screen.getByLabelText("Phone Number"), "0812345678");
  await user.type(screen.getByLabelText("Delivery Address"), "Jl. Sudirman 1");
}

test("renders the delivery step with a summary", () => {
  render(<App />);
  expect(screen.getByText("Delivery Details")).toBeInTheDocument();
  expect(screen.getByText("Summary")).toBeInTheDocument();
  expect(screen.getByText("Dropshipping Fee")).toBeInTheDocument();
});

test("blocks payment until the delivery details are valid", async () => {
  const user = userEvent.setup({ delay: null });
  render(<App />);

  await user.type(screen.getByLabelText("Email"), "not-an-email");
  await user.click(screen.getByRole("button", { name: "Continue to payment" }));

  expect(screen.getByText("Delivery Details")).toBeInTheDocument();
  expect(screen.queryByText("Shipment")).not.toBeInTheDocument();
});

test("phone fields ignore characters that are not part of a phone number", async () => {
  const user = userEvent.setup({ delay: null });
  render(<App />);

  const phone = screen.getByLabelText("Phone Number");
  await user.type(phone, "08a1b2");
  expect(phone).toHaveValue("0812");
});

test("completes a checkout without dropshipping", async () => {
  const user = userEvent.setup({ delay: null });
  render(<App />);

  await user.click(screen.getByText("Send as a dropshipper"));
  expect(screen.queryByText("Dropshipping Fee")).not.toBeInTheDocument();
  expect(screen.queryByLabelText("Dropshipper Name")).not.toBeInTheDocument();

  await fillDeliveryDetails(user);
  await user.click(screen.getByRole("button", { name: "Continue to payment" }));

  await user.click(screen.getByRole("button", { name: /JNE/ }));
  await user.click(screen.getByRole("button", { name: /Bank Transfer/ }));
  expect(screen.getByText("2 days by JNE")).toBeInTheDocument();

  await user.click(
    screen.getByRole("button", { name: "Pay with Bank Transfer" }),
  );

  expect(screen.getByText("Thank you")).toBeInTheDocument();
  expect(screen.getByText(/Order ID : [2-9A-Z]{5}/)).toBeInTheDocument();
  expect(
    screen.getByText("Your items will be delivered by 2 days with JNE"),
  ).toBeInTheDocument();
});

test("dropshipping requires the dropshipper's details", async () => {
  const user = userEvent.setup({ delay: null });
  render(<App />);

  await fillDeliveryDetails(user);
  await user.click(screen.getByRole("button", { name: "Continue to payment" }));
  expect(screen.queryByText("Shipment")).not.toBeInTheDocument();

  await user.type(screen.getByLabelText("Dropshipper Name"), "Toko Budi");
  await user.type(
    screen.getByLabelText("Dropshipper Phone Number"),
    "0811111111",
  );
  await user.click(screen.getByRole("button", { name: "Continue to payment" }));
  expect(screen.getByText("Shipment")).toBeInTheDocument();
});

test("orderTotal adds shipping and the dropship fee", () => {
  expect(orderTotal(2, 9000, false)).toBe(269000);
  expect(orderTotal(2, 9000, true)).toBe(274900);
});

test("validateDelivery applies the field rules", () => {
  const validity = validateDelivery({
    email: "a@b.com",
    phoneNumber: "12345",
    address: "x",
    dropshipName: "",
    dropshipNumber: "123456",
  });
  expect(validity).toEqual({
    email: true,
    phoneNumber: false,
    address: true,
    dropshipName: false,
    dropshipNumber: true,
  });
});
