# Templates & Worked Example — AI Code Assistant (AI-15)

## Template 1: Phiếu Đặc tả & Kế hoạch Kiểm thử (Spec-First & Test Matrix)

```markdown
### Đặc tả kỹ thuật ngắn (Mini-Spec)
- **Mục tiêu**: [Hàm/Endpoint làm gì]
- **Đầu vào (Inputs)**: `[param: type]` — Ràng buộc: [VD: > 0, không rỗng, max length]
- **Đầu ra (Outputs)**: `[ReturnType]` hoặc `[HTTP Status + JSON schema]`
- **Lỗi ngoại lệ (Error Cases)**: [InvalidInputError, NotFoundError, Timeout...]

### Ma trận Kiểm thử (Test Matrix)
| Loại Test | Kịch bản | Input mẫu | Kết quả kỳ vọng |
| :--- | :--- | :--- | :--- |
| Happy Path | Dữ liệu hợp lệ chuẩn | `[...]` | Trả về đúng giá trị tính toán |
| Edge Case | Giá trị biên / rỗng / 0 | `[]` hoặc `0` | Xử lý an toàn, không crash |
| Error Path | Sai kiểu / vượt ngưỡng | `null` / `-1` | Ném lỗi tường minh có thông điệp |
```

## Template 2: Danh mục Rà soát OWASP, Hiệu năng & Refactoring

```markdown
### Checklist Rà soát Trước Khi Merge
- **Bảo mật (OWASP)**:
  - [ ] Đã validate & sanitize mọi input từ người dùng/API ngoài.
  - [ ] Không nối chuỗi trực tiếp vào SQL/Shell command (dùng parameterized query).
  - [ ] Không lộ API key, password hoặc stack trace nhạy cảm ra response.
  - [ ] Đã kiểm tra phân quyền (Authorization) trước khi đọc/ghi tài nguyên.
- **Hiệu năng**:
  - [ ] Không có truy vấn N+1 trong vòng lặp; dùng batch/eager loading khi cần.
  - [ ] Độ phức tạp thời gian & bộ nhớ phù hợp với kích thước dữ liệu dự kiến.
- **Refactoring**:
  - [ ] Hàm dài > 40 dòng hoặc lồng ghép > 3 tầng đã được tách nhỏ.
  - [ ] Đã loại bỏ mã trùng lặp và hằng số ma (magic numbers).
```

## Worked Example (Ví dụ thực tế): Gỡ lỗi & Tái cấu trúc hàm tính giảm giá đơn hàng (Python)

- **Chẩn đoán nguyên nhân gốc (Root Cause)**:
  - Hàm cũ cộng dồn trực tiếp `%` giảm giá từ nhiều mã khuyến mãi khiến tổng giảm giá vượt 100%, dẫn đến `total < 0` khi khách áp dụng 2 voucher cùng lúc, đồng thời không chặn giá trị âm từ input.
- **Mã nguồn sửa lỗi theo mô-đun**:

```python
def calculate_final_price(subtotal: float, discount_rates: list[float]) -> float:
    """Tính giá cuối cùng sau khi áp dụng tối đa 100% tổng mức giảm."""
    if subtotal < 0:
        raise ValueError("subtotal must be non-negative")
    if any(rate < 0 or rate > 1 for rate in discount_rates):
        raise ValueError("each discount rate must be between 0 and 1")

    capped_discount = min(sum(discount_rates), 1.0)
    return round(subtotal * (1.0 - capped_discount), 2)
```

- **Kiểm thử hồi quy (Unit Test)**:
  - Happy path: `calculate_final_price(100_000, [0.1, 0.2]) == 70_000.0`
  - Edge case: `calculate_final_price(100_000, [0.6, 0.5]) == 0.0` (chặn âm tiền).
  - Error path: `calculate_final_price(100_000, [-0.1])` -> ném `ValueError` (chặn input độc hại làm tăng giá).
- **Rà soát OWASP & Hiệu năng nhanh**:
  - *Input Validation*: Đã chặn `subtotal < 0` và `rate` ngoài đoạn `[0, 1]`.
  - *Độ phức tạp*: $O(k)$ với $k$ là số mã giảm giá; không cấp phát bộ nhớ phụ đáng kể.
- **Lệnh kiểm chứng**: `pytest tests/test_pricing.py -v`
