# Debug Profile Image Issue

## Steps to Debug:

### 1. Check Browser Console
Open browser console (F12) and check for these logs:
- "Profile data:" - Should show the full profile response
- "Image from DB:" - Should show the image data (base64 string)
- "FitTrackSettings - Profile data:" - Settings page profile data
- "FitTrackSettings - Image:" - Settings page image data

### 2. Check if Image is Saved in Database
Run this in MongoDB or check via API:
```javascript
// Check profile collection
db.profiles.findOne({ user: YOUR_USER_ID })
```

Look for the `image` field - it should contain a base64 string starting with "data:image/..."

### 3. Verify API Response
Test the API directly:
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:5000/api/profile/me
```

Check if response contains `image` field.

### 4. Common Issues & Solutions:

#### Issue 1: Image not saving to database
**Solution:** Make sure you're uploading image on profile page and clicking "Save"

#### Issue 2: Image field is null/undefined
**Solution:** 
- Upload image again on profile page
- Check validation (must be JPG/PNG/WEBP, < 5MB)
- Check browser console for errors

#### Issue 3: Image saved but not displaying
**Solution:**
- Clear browser cache
- Check if image data starts with "data:image/"
- Verify the image is valid base64

#### Issue 4: Wrong field name
**Solution:** Backend might be using `profileImage` instead of `image`
- Check Profile model schema
- Update frontend to use correct field name

### 5. Quick Fix Test:

Add this to your browser console when on dashboard:
```javascript
// Check localStorage
console.log('Token:', localStorage.getItem('accessToken'));

// Fetch profile manually
fetch('http://localhost:5000/api/profile/me', {
  headers: { 'Authorization': `Bearer ${localStorage.getItem('accessToken')}` }
})
.then(r => r.json())
.then(data => {
  console.log('Manual fetch result:', data);
  console.log('Image field:', data.data?.image);
  console.log('ProfileImage field:', data.data?.profileImage);
});
```

### 6. Expected Console Output:
```
Profile data: { success: true, data: { name: "John", image: "data:image/png;base64,iVBOR..." } }
Image from DB: data:image/png;base64,iVBOR...
```

### 7. If Still Not Working:

Check these files have correct code:
- ✅ `/frontend/src/Dashboard/Header.jsx` - Has useEffect to fetch image
- ✅ `/frontend/src/admincomponents/FitTrackSettings.jsx` - Has useEffect to fetch image
- ✅ `/backend/controllers/profileController.js` - Saves `image` field
- ✅ `/backend/models/Profile.js` - Has `image` field defined

### 8. Alternative: Use profileImage field

If backend is using `profileImage.url` instead of `image`, update frontend:

**Header.jsx:**
```javascript
setProfileImage(data.data.profileImage?.url || data.data.image);
```

**FitTrackSettings.jsx:**
```javascript
setUserAvatar(profileData.data.profileImage?.url || profileData.data.image);
```
