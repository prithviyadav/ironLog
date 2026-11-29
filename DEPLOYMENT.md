# IronLog deployment
In GitHub Settings > Pages, choose Deploy from a branch, main, / (root), after merging the PR. Open https://prithviyadav.github.io/ironLog/ on your phone. On iOS use Safari > Share > Add to Home Screen; on Android use Chrome > Install app. First launch requires internet and successful service worker installation to cache the pinned CDN dependencies.
 
Data is local to the browser/app storage. Export complete JSON backups regularly to Files or cloud storage. Restore replaces workouts after confirmation; legacy workout-only exports preserve other settings. Existing demo-like records are retained to avoid deleting genuine data; delete unwanted workouts manually. No cloud sync or backend is provided.

## Manual acceptance checklist (not yet executed)
- Fresh storage starts empty; reload empty storage and confirm no demo workouts.
- Log strength and cardio sets with notes; reload and verify persistence.
- Open a later session and verify previous sets and notes; reuse values.
- Open a historical date, add an exercise and edit sets and notes; confirm today is unchanged.
- Export, restore in a fresh browser, compare workouts, custom groups, bodyweight and preferences.
- Reject malformed JSON and cancel a valid restore; verify existing data is unchanged.
- Install on phone, wait for service worker activation, switch to airplane mode, reload and log a set.
- Verify narrow mobile layout and keyboard behavior.
