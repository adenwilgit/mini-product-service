import { describe, expect, test } from "bun:test";

describe("Mini Product Service", () => {
	test("penjumlahan harus menghasilkan nilai yang benar", () => {
		const result = 10 + 5;

		expect(result).toBe(15);
	});

	test("nama produk harus berupa string", () => {
		const productName = "Laptop";

		expect(typeof productName).toBe("string");
	});
});
