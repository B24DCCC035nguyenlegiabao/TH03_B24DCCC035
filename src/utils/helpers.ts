// src/utils/helpers.ts

/**
 * Định dạng số thành tiền tệ Việt Nam Đồng.
 * @param amount Số tiền cần định dạng.
 * @returns Chuỗi tiền tệ đã định dạng (ví dụ: 10.000.000 ₫).
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(amount);
};
