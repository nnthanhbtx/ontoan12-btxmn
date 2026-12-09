# Security Specification (`security_spec.md`)

## 1. Data Invariants
1. **Path ID Integrity**: Every `/examSubmissions/{submissionId}` document must have an `id` matching `^[a-zA-Z0-9_\-]+$` (<= 128 chars) and equal to the path wildcard `submissionId`.
2. **Room Scope Guard**: Every submission must include `roomCode == 'btxmn_toan12_11'` so list queries explicitly filter on `resource.data.roomCode == 'btxmn_toan12_11'`.
3. **Strict Schema & Key Whitelisting**: Only the 16 defined keys (`id`, `roomCode`, `studentName`, `className`, `examId`, `examTitle`, `totalScore`, `part1Score`, `part2Score`, `part3Score`, `part4Score`, `durationSeconds`, `rank`, `submittedAt`, `violationCount`, `sourceOrigin`, `createdAt`) are allowed; any shadow or extra field is rejected.
4. **Score & Duration Bounds**: All score fields (`totalScore`, `part1Score`, `part2Score`, `part3Score`, `part4Score`) must be numbers in `[0, 10]`, `durationSeconds` in `[1, 86400]`, and `violationCount` in `[0, 500]`.
5. **Temporal Integrity**: `createdAt` must equal `request.time` on creation.
6. **Immutability**: Once a student submits an exam (`create`), the submission record cannot be modified (`allow update: if false;`), preventing score tampering. Deletion is restricted to the verified teacher admin (`nnthanhbtx@gmail.com`) or authenticated teacher session.

## 2. The "Dirty Dozen" Payloads
1. **Shadow Field Injection**: `{ ..., "isAdmin": true }` -> Rejected by `hasOnly()`.
2. **Oversized Student Name (10KB)**: `{ ..., "studentName": "A".repeat(10000) }` -> Rejected by `.size() <= 120`.
3. **Invalid Score Out of Bounds**: `{ ..., "totalScore": 999 }` -> Rejected by `totalScore <= 10`.
4. **Negative Score**: `{ ..., "totalScore": -5 }` -> Rejected by `totalScore >= 0`.
5. **Forged Timestamp**: `{ ..., "createdAt": timestamp.value(0) }` -> Rejected by `incoming().createdAt == request.time`.
6. **Mismatched Document ID**: Path `/examSubmissions/sub-1` with payload `id: "sub-2"` -> Rejected by `incoming().id == submissionId`.
7. **Poisoned Path ID**: Path `/examSubmissions/invalid$id!` -> Rejected by `isValidId(submissionId)`.
8. **Invalid Room Code**: `{ ..., "roomCode": "other_room" }` -> Rejected by `incoming().roomCode == 'btxmn_toan12_11'`.
9. **Post-Submission Score Tampering (Update)**: Updating `totalScore` after creation -> Rejected by `allow update: if false`.
10. **Invalid Rank Enum**: `{ ..., "rank": "Hạng Nhất" }` -> Rejected by `rank in ['Xuất sắc', 'Giỏi', 'Khá', 'Trung bình', 'Cần cố gắng']`.
11. **Unbounded List Query Without Room Filter**: Querying `/examSubmissions` without `where('roomCode', '==', 'btxmn_toan12_11')` -> Rejected by `resource.data.roomCode == 'btxmn_toan12_11'`.
12. **Unverified Admin Email Spoof on Delete**: Attempting delete with `email == 'nnthanhbtx@gmail.com'` but `email_verified == false` -> Rejected by `request.auth.token.email_verified == true`.
