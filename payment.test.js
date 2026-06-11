const checkPayment = require("./payment");

describe("checkPayment Function Test", () => {

  test("invalid string input", () => {
    expect(checkPayment("abc")).toEqual({
      success: false,
      message: "Invalid amount"
    });
  });

  test("null input", () => {
    expect(checkPayment(null)).toEqual({
      success: false,
      message: "Invalid amount"
    });
  });

  test("0 amount", () => {
    expect(checkPayment(0)).toEqual({
      success: false,
      message: "Payment rejected"
    });
  });

  test("negative amount", () => {
    expect(checkPayment(-50)).toEqual({
      success: false,
      message: "Payment rejected"
    });
  });

  test("amount less than 100", () => {
    expect(checkPayment(50)).toEqual({
      success: false,
      message: "Payment rejected"
    });
  });

  test("amount equal 100", () => {
    expect(checkPayment(100)).toEqual({
      success: true,
      message: "Payment accepted"
    });
  });

  test("amount greater than 100", () => {
    expect(checkPayment(150)).toEqual({
      success: true,
      message: "Payment accepted"
    });
  });

});