# Publishing class recordings

An administrator can select a Google Drive MP4 and a lesson. The LMS uploads it to a private Cloudflare R2 bucket and attaches it when the upload finishes. Automatic meeting detection and lesson matching are not yet available, so verify the recording and destination carefully.

## Setup

A technical administrator must configure Google Workspace, Google Drive, Cloudflare R2 and the backend using the [integration guide](../backend/RECORDING_INTEGRATION.md). Keep the backend running so jobs can progress. Test with a sample recording before use.

## Publish a recording

1. Record the Google Meet and wait for Google to create the MP4 in the organizer's Drive.
2. Sign in as an administrator and open **Workshops → Publish class recordings**.
3. Select an organizer, verify the recording and select its destination lesson.
4. Select **Publish recording**, then check **Publishing activity**. The worker uploads and attaches the file.
5. Open the unlocked lesson as a student and verify playback.

If a job fails, check the integration settings and select **Retry**; the upload starts again. For playback errors, check the bucket's CORS policy and the MP4's browser compatibility. R2 playback links allow downloads while valid. Existing Bunny or Stream recordings still need their original configuration until migrated.
