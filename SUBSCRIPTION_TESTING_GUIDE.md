# Subscription Flow - Quick Testing Guide

## Test Scenario 1: New User Subscription

### Steps:
1. Open browser and go to `http://localhost:3000/subscription-plans`
2. Click "Subscribe Now" on any plan (e.g., Basic - $9.99)
3. You should be redirected to `/register` page
4. Notice the plan details shown at top: "Complete registration for Basic Plan - $9.99/month"
5. Fill in registration form:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
6. Click "Create Account"
7. You should be redirected to `/payment` page
8. Fill in card details:
   - Card Number: 4242 4242 4242 4242
   - Name: TEST USER
   - Expiry: 12/25
   - CVV: 123
9. Click "Pay $9.99"
10. Wait for payment processing (3 seconds)
11. See "Payment Successful!" message
12. Redirected to `/dashboard`
13. Check dashboard - you should see:
    - Green "Active Plan" card showing "Basic"
    - Subscription status in header
    - "Upgrade" button

### Expected Results:
✅ Plan details preserved through registration
✅ Payment page shows correct plan
✅ Subscription saved after payment
✅ Dashboard shows active subscription
✅ Header shows subscription status

---

## Test Scenario 2: Existing User Login & Subscribe

### Steps:
1. Logout if logged in
2. Go to `http://localhost:3000/subscription-plans`
3. Click "Subscribe Now" on Pro plan ($19.99)
4. Redirected to `/register` page
5. Click "Sign in" link at bottom
6. Login with existing credentials:
   - Email: test@example.com
   - Password: password123
7. After login, automatically redirected to `/payment`
8. Fill card details and complete payment
9. Redirected to `/dashboard`
10. Check subscription updated to "Pro"

### Expected Results:
✅ Login redirects to payment with pending subscription
✅ Subscription updated successfully
✅ Dashboard shows new plan

---

## Test Scenario 3: Google OAuth Subscription

### Steps:
1. Logout if logged in
2. Go to `http://localhost:3000/subscription-plans`
3. Click "Subscribe Now" on Elite plan ($29.99)
4. On register page, click "Sign in with Google"
5. Complete Google authentication
6. Automatically redirected to `/payment`
7. Complete payment
8. Check dashboard for Elite subscription

### Expected Results:
✅ Google auth works with subscription flow
✅ Payment page receives plan details
✅ Subscription saved correctly

---

## Test Scenario 4: Upgrade Subscription

### Steps:
1. Login with user who has Basic plan
2. Go to `/dashboard`
3. Click "Upgrade" button in subscription card OR header
4. Redirected to `/subscription-plans`
5. Click "Subscribe Now" on Pro or Elite plan
6. Redirected to `/payment` (already logged in)
7. Complete payment
8. Return to dashboard
9. Check subscription updated

### Expected Results:
✅ Upgrade button visible for active subscribers
✅ Can select higher tier plan
✅ Subscription updates correctly
✅ Old plan replaced with new plan

---

## Test Scenario 5: Admin View Subscriptions

### Steps:
1. Login as admin:
   - Email: admin@admin.com
   - Password: 12345678
2. Go to `/admin` dashboard
3. Check "Active Subscriptions" KPI card
4. Should show count of active subscriptions
5. Go to `/admin/reports`
6. Check "Active Subscriptions" metric
7. Should show same count with growth percentage

### Expected Results:
✅ Admin can see subscription count
✅ Reports show subscription metrics
✅ Revenue calculated from subscriptions
✅ Real-time updates (refreshes every 5 seconds)

---

## Test Scenario 6: Subscribe from Dashboard

### Steps:
1. Login with user who has NO subscription
2. Go to `/dashboard`
3. See orange "No Active Plan" card
4. Click "Subscribe Now" button
5. Redirected to `/subscription-plans`
6. Select and subscribe to any plan
7. Complete payment
8. Return to dashboard
9. Orange card should now be green "Active Plan"

### Expected Results:
✅ Non-subscribers see "Subscribe Now"
✅ Button redirects to plans page
✅ After subscription, card updates to green
✅ Shows active plan name

---

## Test Scenario 7: Header Subscription Display

### Steps:
1. Login with subscribed user
2. Navigate to any dashboard page:
   - `/dashboard`
   - `/exercises`
   - `/schedule`
   - `/workout-tracker`
3. Check header on each page
4. Should see green badge with plan name
5. Should see "Upgrade" button

### Expected Results:
✅ Subscription status visible on all pages
✅ Plan name displayed correctly
✅ Upgrade button always accessible
✅ Consistent UI across pages

---

## Test Scenario 8: Multiple Plan Changes

### Steps:
1. Subscribe to Basic plan
2. Upgrade to Pro plan
3. Upgrade to Elite plan
4. Check localStorage:
   - Open DevTools → Application → Local Storage
   - Check `currentUser` object
   - Should have latest subscription (Elite)
5. Check admin reports
6. Should show 1 active subscription (not 3)

### Expected Results:
✅ Only latest subscription stored
✅ Previous subscriptions replaced
✅ No duplicate subscriptions
✅ Admin count accurate

---

## Verification Checklist

After testing, verify:

### User Side:
- [ ] Can subscribe from plans page
- [ ] Registration preserves plan selection
- [ ] Payment page shows correct plan
- [ ] Subscription saved after payment
- [ ] Dashboard shows subscription status
- [ ] Header shows subscription status
- [ ] Upgrade button works
- [ ] Can change plans
- [ ] Google OAuth works with subscriptions

### Admin Side:
- [ ] Can see total active subscriptions
- [ ] Subscription count updates in real-time
- [ ] Revenue calculated correctly
- [ ] Reports show subscription metrics
- [ ] User list shows subscription status

### Data Persistence:
- [ ] Subscription in localStorage.currentUser
- [ ] Subscription in localStorage.registeredUsers
- [ ] Card details (last 4 digits) stored
- [ ] Plan details complete
- [ ] Status set to 'active'

---

## Common Issues & Solutions

### Issue 1: Redirected to wrong page after payment
**Solution:** Check if `pendingSubscription` is cleared from localStorage

### Issue 2: Subscription not showing in dashboard
**Solution:** Refresh page or check if `currentUser` has subscription object

### Issue 3: Admin not seeing subscriptions
**Solution:** Make sure users have `status: 'active'` in subscription

### Issue 4: Google OAuth not working
**Solution:** Check if Google OAuth is configured in environment

### Issue 5: Payment page not receiving plan
**Solution:** Check navigation state and localStorage for `pendingSubscription`

---

## Quick Debug Commands

Open browser console and run:

```javascript
// Check current user subscription
JSON.parse(localStorage.getItem('currentUser')).subscription

// Check all registered users
JSON.parse(localStorage.getItem('registeredUsers'))

// Check pending subscription
JSON.parse(localStorage.getItem('pendingSubscription'))

// Clear all data (reset)
localStorage.clear()

// Set test subscription
const user = JSON.parse(localStorage.getItem('currentUser'));
user.subscription = {
  plan: 'pro',
  planName: 'Pro',
  price: '$19.99',
  startDate: new Date().toISOString(),
  status: 'active'
};
localStorage.setItem('currentUser', JSON.stringify(user));
```

---

## Test Data

### Test Users:
```
Admin:
- Email: admin@admin.com
- Password: 12345678

Regular User:
- Email: test@example.com
- Password: password123
```

### Test Cards:
```
Valid Card:
- Number: 4242 4242 4242 4242
- Expiry: 12/25
- CVV: 123
- Name: TEST USER
```

### Plans:
```
Basic: $9.99/month
Pro: $19.99/month
Elite: $29.99/month
```

---

## Success Criteria

All tests pass if:
1. ✅ Users can subscribe without errors
2. ✅ Authentication flow works correctly
3. ✅ Payment completes successfully
4. ✅ Subscriptions display in dashboard
5. ✅ Subscriptions display in header
6. ✅ Admin can view subscriptions
7. ✅ Upgrades work correctly
8. ✅ Google OAuth integrates properly
9. ✅ Data persists correctly
10. ✅ No console errors

---

## Performance Checks

- [ ] Page loads in < 2 seconds
- [ ] Payment processing completes in 3 seconds
- [ ] Admin reports refresh every 5 seconds
- [ ] No memory leaks
- [ ] Smooth navigation between pages

---

## Browser Compatibility

Test in:
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

---

## Mobile Responsiveness

Test on:
- [ ] Mobile (< 768px)
- [ ] Tablet (768px - 1024px)
- [ ] Desktop (> 1024px)

---

Happy Testing! 🚀
