# DeepFake Detector

## Current State
New project — no existing application files.

## Requested Changes (Diff)

### Add
- Deepfake detection web app with image and video upload
- Drag-and-drop upload interface
- Simulated AI analysis with confidence scores and detection metrics
- Recent analysis history (stored in backend)
- Detailed results view with detection points and anomaly data
- Dashboard with scan statistics

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend: Store scan records (filename, type, timestamp, result, confidence score, detection points)
2. Backend: CRUD for scan history (add scan, list scans, get scan by id)
3. Frontend: Dashboard layout — nav, upload dropzone, recent results list, scan detail view
4. Frontend: Upload handler that submits file metadata and runs simulated detection
5. Frontend: Results display with confidence percentage, detection points, anomaly chart
6. Frontend: Match dark cybersecurity SaaS aesthetic from design preview
