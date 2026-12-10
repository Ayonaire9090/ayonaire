# Publishing class recordings

An administrator can select a Google Drive MP4 and a lesson. The LMS uploads it to Bunny Stream and attaches it after processing. Configured workshops can also discover and publish their recordings automatically. Verify the recording and destination carefully.

## Setup

A technical administrator must configure Google Workspace, Google Drive, Bunny Stream and the backend using the [integration guide](../backend/RECORDING_INTEGRATION.md). Keep the backend running so jobs can progress. Test with a sample recording before use.

## Publish a recording

1. Record the Google Meet and wait for Google to create the MP4 in the organizer's Drive.
2. Sign in as an administrator and open **Workshops → Publish class recordings**.
3. Select an organizer, verify the recording and select its destination lesson.
4. Select **Publish recording**, then check **Publishing activity**. The worker uploads and attaches the file.
5. Open the unlocked lesson as a student and verify playback.

If a job fails, check the integration settings and select **Retry**; the upload starts again. For playback errors, check the Bunny library's embed token settings. Signed playback links expire after six hours; refresh the course to obtain a new link. Removing a recording from a lesson does not delete it from Bunny.
