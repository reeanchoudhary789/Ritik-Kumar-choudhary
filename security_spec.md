# Security Specification & Threat Model

## Application Scope
Video Editing Portfolio and Management System for Ritik Kumar Choudhary.
Owner/Admin: `reeanchoudhary9973417255@gmail.com`
Role-Based Access:
- **Admin**: Full authority over site configuration (Profile DP, Bio, Intro Video, Portfolio Works, Review Approvals, Client Inquiries).
- **Authenticated User (Client/Viewer)**: Can log in via Google, update own user profile, submit reviews, submit project inquiries, and manage own bookmarks.
- **Public**: Can read public portfolio works, approved reviews, site settings, and submit project inquiries.

---

## 1. Data Invariants
1. `settings/*`: Only verified Admins (`isAdmin()`) can write or modify portfolio settings (DP, Bio, Intro Video URL).
2. `admins/*`: Immutable from client-side or restricted solely to bootstrap admin.
3. `portfolioVideos/*`: Publicly readable; create/update/delete strictly gated to `isAdmin()`.
4. `reviews/*`: Publicly readable if `status == 'approved'` or author or admin; create allowed for authenticated or validated submitters; moderation updates gated to `isAdmin()`.
5. `inquiries/*`: Any visitor or user can submit an inquiry; reading and updating status is restricted to `isAdmin()` or the creating `userId`.
6. `bookmarks/*`: Strictly partitioned to `request.auth.uid == resource.data.userId`.
7. `users/*`: Users can only create and update their own document `users/{userId}` where `userId == request.auth.uid`, and cannot elevate their role to `admin`.

---

## 2. The "Dirty Dozen" Threat Payloads
1. **Malicious DP Tampering**: Non-admin attempting `update /settings/profile` with malicious `avatarUrl`. -> *DENIED*.
2. **Role Escalation via User Registration**: User creating `/users/{uid}` with `role: "admin"`. -> *DENIED*.
3. **Ghost Field Poisoning**: Malicious payload adding `__secret_admin: true` during update. -> *DENIED*.
4. **Unapproved Video Injection**: Non-admin sending `setDoc /portfolioVideos/malicious_1` with phishing URL. -> *DENIED*.
5. **Review Impersonation**: Attacker submitting review with `userId` of another creator. -> *DENIED*.
6. **Inquiry Data Scraping**: Normal user running collection list query over `/inquiries`. -> *DENIED*.
7. **Cross-User Bookmark Hijacking**: User trying to read/delete `/bookmarks/other_user_bookmark`. -> *DENIED*.
8. **ID String Overflow / Denial of Wallet**: Passing a 50KB string as a Document ID. -> *DENIED*.
9. **Unverified Email Spoofing**: Attacker generating a token with admin email but `email_verified == false`. -> *DENIED*.
10. **Timestamp Manipulation**: Client providing backdated `createdAt` timestamp. -> *DENIED*.
11. **Negative / Out-of-bounds Rating**: User submitting a review with `rating: 99` or `rating: -5`. -> *DENIED*.
12. **Settings Lockout**: User attempting to delete `/settings/profile`. -> *DENIED*.
