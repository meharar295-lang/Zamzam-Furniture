# Zamzam Furniture — Security Specification

## 1. Data Invariants
1. Every document inside `/users/{userId}/profile/{docId}` is isolated PII and may only be read or written by `request.auth.uid == userId` with verified email.
2. Every wishlist entry inside `/users/{userId}/wishlist/{productId}` belongs exclusively to `userId` and enforces `incoming().userId == request.auth.uid`.
3. Every order inside `/orders/{orderId}` must originate with `status == 'Confirmed'`, strictly positive numeric totals, server-enforced `createdAt == request.time`, and valid `orderNumber` (`^ZZ-[0-9]{4,8}$`).
4. Orders may only transition from `Confirmed` to `Cancelled` by the owning user; once `Cancelled` or `Delivered`, updates are rejected (terminal state locking).
5. Every line item inside `/orders/{orderId}/items/{itemId}` checks the parent order via `get()` (Master Gate) to guarantee relational ownership (`parentOrder.data.userId == request.auth.uid`).
6. Every saved design inside `/layerDesigns/{designId}` enforces bounded string sizes, hex color patterns, strict enum template/background values, and bounded arrays (`layerOrder` / `hiddenLayerIds` <= 24).
7. Every `allow list` rule evaluates `resource.data.userId == request.auth.uid` (no blanket signed-in list access).

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Identity Spoofing on Order Create**: Authenticated user `uidA` submits `orders/ord1` with `userId: "uidB"`. -> DENIED.
2. **Shadow Field Injection on Profile**: Authenticated user submits `users/uidA/profile/info` containing extra field `isAdmin: true`. -> DENIED.
3. **Unverified Email Write**: User token with `email_verified: false` attempts to write wishlist item. -> DENIED.
4. **Cross-User PII Read**: User `uidA` attempts `get` on `users/uidB/profile/info`. -> DENIED.
5. **Client Timestamp Forgery**: User submits `layerDesigns/d1` with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`. -> DENIED.
6. **Order Status Shortcutting**: User creates an order directly with `status: "Delivered"`. -> DENIED.
7. **Terminal State Mutation**: User updates a `Cancelled` order back to `Confirmed`. -> DENIED.
8. **Value Poisoning on Update**: User updates an order's `total` from `2400` to `0.01` while cancelling. -> DENIED.
9. **ID Poisoning**: User tries to create `/orders/` with a 1500-character document ID containing special characters. -> DENIED.
10. **Array Overflow**: User submits `layerOrder` array containing 100 entries on `/layerDesigns/d1`. -> DENIED.
11. **Unscoped List Query**: User runs `getDocs(collection(db, 'orders'))` without filtering by `userId == auth.uid`. -> DENIED.
12. **Orphaned Order Item**: User attempts to write `/orders/missingOrder/items/i1` where parent order does not exist or belongs to `uidB`. -> DENIED.
