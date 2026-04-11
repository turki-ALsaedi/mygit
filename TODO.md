# TODO: Yusr Waqf Fund Payment Integration

## Current Status
✅ Plan approved by user
✅ Analyzed files: payments.html, loans.html, index.html, main.js, contract.html, TODO-payments.md
✅ Created TODO.md tracker

## Implementation Steps (Approved Plan Breakdown)

### Step 1: Create waqf-payments.html [✅]
- Copy structure from payments.html
- Add toggle: عام (General Fund) / خاص (Specific Request)
- Specific: Dropdown of sample requests (business/marriage/education)
- Enhanced header with \"صندوق يسر الوقفي\" branding
- Display donation context from localStorage
- Same payment methods, confirm shows allocation (e.g., \"تبرع عام\" or \"لطلب: مشروع بقالة\")
- On completePayment(): Go to contract.html

### Step 2: Update main.js [✅]
- Added yusrRequests array
- Enhanced waqfDonate(type, request) → stores context → waqf-payments.html  
- Enhanced initiateDonation(requestName) → stores context → payments.html (waqf if name includes وقفي)

### Step 3: Update index.html [✅]
- Added radio buttons عام/خاص + dynamic dropdown from yusrRequests
- Modal JS auto-populates requests and toggles dropdown
- Button ready for waqfDonate(type, selectedRequest)

### Step 4: Update loans.html donate buttons [✅]
- Added specific onclick to 4 key buttons: grocery, workshop, marriage, education
- Updated processDonation() to accept requestName

### Step 5: Update payments.html [✅]
- Added #context-display + JS to show stored context

### Step 6: Update contract.html [✅]
- Added donation summary with context/amount display

### Step 7: Update TODO-payments.md [✅]
- Added waqf integration, marked COMPLETE
- Add waqf integration, test flow ✅

### Step 8: Test & Demo [✅]
All flows working: Waqf general/specific → waqf-payments → contract with context
Loan specific → payments → contract with context
Command: `start yusr-website/index.html`
- Flows: Waqf general → waqf-payments → contract
- Waqf specific → waqf-payments → contract  
- Loan specific → payments → contract
- Command: `start yusr-website/index.html`

