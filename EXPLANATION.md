# Project Issue Summary and Fixes

## Summary
I reviewed the project files and found the following errors and inconsistencies.

## Fixes Applied

### 1. `src/App.js`
- Fixed the incorrect import: `import React from "react-dom"` was invalid. Changed to `import React from "react"`.
- Removed an unused local `RestroCard` component in `App.js` that contained invalid JSX and incorrect image source logic.
- Kept the entrypoint logic intact with `ReactDOM.createRoot(document.getElementById("ddd"))`.

### 2. `src/components/RestroCard.js`
- Corrected the restaurant image source from `resData.info.id` to `resData.info.cloudinaryImageId`.
- Added optional chaining for cuisines: `resData.info.cuisines?.join(", ")`.
- Improved rating display using `resData.info.avgRatingString || resData.info.avgRating`.
- Fixed cost display to support both numeric and string `costForTwo` values.

### 3. `src/components/Body.js`
- Added loading and error states so the shimmer does not remain forever after a failed fetch.
- Added request headers and a flexible parser that searches response cards for restaurant data.
- Added console logging and user-visible error messaging for API failures.

### 4. `package.json`
- Removed the invalid dependency `reactdom`.
- Removed unused dependencies that are not needed for a client-side React app: `express` and `process`.
- Kept `react`, `react-dom`, `parcel`, and `nodemon`.

## Notes
- `src/App.js` is used as the module entrypoint in `index.html`, so the app entry setup is important.
- The API response shape may change, so if restaurant cards still do not render, the fetch parsing path in `Body.js` may need adjustment.

## Recommended next steps
1. Run `npm install` to update dependencies.
2. Start the app with `npm start`.
3. Verify the app loads and restaurant cards display correctly.
